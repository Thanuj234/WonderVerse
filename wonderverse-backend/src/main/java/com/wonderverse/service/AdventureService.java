package com.wonderverse.service;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.AdventureRequest;
import com.wonderverse.dto.AdventureResponse;

import com.wonderverse.entity.AdventureQuest;
import com.wonderverse.entity.User;

import com.wonderverse.enums.Mood;
import com.wonderverse.enums.AdventurePreference;

import com.wonderverse.repository.AdventureQuestRepository;
import com.wonderverse.repository.UserRepository;

@Service
public class AdventureService {

    private final AdventureQuestRepository questRepository;

    private final UserRepository userRepository;

    public AdventureService(
            AdventureQuestRepository questRepository,
            UserRepository userRepository) {

        this.questRepository = questRepository;
        this.userRepository = userRepository;
    }

    // Retrieve all available adventures

    @Transactional(readOnly = true)
    public List<AdventureResponse> getAllQuests() {

        return questRepository.findByActiveTrue()
            .stream()
            .map(quest -> mapToResponse(quest, 0))
            .toList();
    }

    // Retrieve a single adventure

    @Transactional(readOnly = true)
    public AdventureResponse getQuest(Long questId) {

        AdventureQuest quest = questRepository
            .findById(questId)
            .filter(AdventureQuest::isActive)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Adventure not found"
                )
            );

        return mapToResponse(quest, 0);
    }

    // Generate personalized recommendations

    @Transactional(readOnly = true)
    public List<AdventureResponse> recommendQuests(
            String email,
            AdventureRequest request) {

        User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );

        // Use request duration or onboarding preference

        int duration =
            request.durationMinutes() != null

                ? request.durationMinutes()

                : user.getAdventureMinutes() != null

                    ? user.getAdventureMinutes()

                    : 30;

        // Use request environment or onboarding preference

        AdventurePreference environment =
            request.environment() != null

                ? request.environment()

                : user.getAdventurePreference() != null

                    ? user.getAdventurePreference()

                    : AdventurePreference.ANYWHERE;

        // Retrieve user's interests

        Set<String> interests = user.getInterests()
            .stream()
            .map(interest ->
                interest.getName()
                    .toLowerCase(Locale.ROOT)
            )
            .collect(Collectors.toSet());

        // Retrieve compatible quests

        List<AdventureQuest> quests = questRepository
            .findByActiveTrueAndDurationMinutesLessThanEqual(
                duration
            );

        // Filter, score, sort and return top three

        return quests.stream()

            .filter(quest ->
                isEnvironmentCompatible(
                    quest.getEnvironment(),
                    environment
                )
            )

            .map(quest -> {

                int score = calculateScore(
                    quest,
                    request.mood(),
                    interests,
                    environment,
                    duration
                );

                return mapToResponse(quest, score);
            })

            .sorted(
                Comparator.comparingInt(
                    AdventureResponse::matchScore
                )
                .reversed()
                .thenComparing(AdventureResponse::id)
            )

            .limit(3)

            .toList();
    }

    // Check environment compatibility

    private boolean isEnvironmentCompatible(
            AdventurePreference questEnvironment,
            AdventurePreference userEnvironment) {

        return userEnvironment
                    == AdventurePreference.ANYWHERE

            || questEnvironment
                    == AdventurePreference.ANYWHERE

            || questEnvironment == userEnvironment;
    }

    // Calculate recommendation score

    private int calculateScore(
            AdventureQuest quest,
            Mood mood,
            Set<String> interests,
            AdventurePreference environment,
            int duration) {

        int score = 0;

        // Mood match

        if (quest.getMood() == mood) {
            score += 40;
        }

        // Interest match

        if (interests.contains(
                quest.getCategory()
                    .toLowerCase(Locale.ROOT))) {

            score += 30;
        }

        // Environment match

        if (quest.getEnvironment() == environment) {
            score += 20;
        }

        // Duration match

        if (quest.getDurationMinutes() == duration) {
            score += 10;
        }

        return score;
    }

    // Convert entity into DTO

    private AdventureResponse mapToResponse(
            AdventureQuest quest,
            int score) {

        return new AdventureResponse(

            quest.getId(),
            quest.getTitle(),
            quest.getDescription(),
            quest.getInstructions(),
            quest.getCategory(),
            quest.getMood(),
            quest.getEnvironment(),
            quest.getDurationMinutes(),
            quest.getXpReward(),
            quest.getSafetyTip(),
            score
        );
    }
}