package com.wonderverse.service;

import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.InterestResponse;
import com.wonderverse.dto.OnboardingRequest;
import com.wonderverse.dto.OnboardingResponse;
import com.wonderverse.entity.Interest;
import com.wonderverse.entity.User;
import com.wonderverse.repository.InterestRepository;
import com.wonderverse.repository.UserRepository;

@Service
public class OnboardingService {

    private final UserRepository userRepository;

    private final InterestRepository interestRepository;

    public OnboardingService(
            UserRepository userRepository,
            InterestRepository interestRepository) {

        this.userRepository = userRepository;
        this.interestRepository = interestRepository;
    }

    // Retrieve all available interests

    @Transactional(readOnly = true)
    public List<InterestResponse> getAllInterests() {

        return interestRepository
                .findAllByOrderByNameAsc()
                .stream()
                .map(interest -> new InterestResponse(
                    interest.getId(),
                    interest.getName()
                ))
                .toList();
    }

    // Retrieve the current user's preferences

    @Transactional(readOnly = true)
    public OnboardingResponse getPreferences(
            String email) {

        User user = findUser(email);

        return mapToResponse(user);
    }

    // Complete or update onboarding

    @Transactional
    public OnboardingResponse completeOnboarding(
            String email,
            OnboardingRequest request) {

        User user = findUser(email);

        Set<Integer> allowedDurations =
                Set.of(10, 15, 30, 60, 120);

        if (!allowedDurations.contains(
                request.adventureMinutes())) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid adventure duration"
            );
        }

        List<Interest> selectedInterests =
                interestRepository.findAllById(
                    request.interestIds()
                );

        if (selectedInterests.size()
                != request.interestIds().size()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "One or more selected interests are invalid"
            );
        }

        user.setCountry(request.country().trim());

        user.setLanguage(request.language().trim());

        user.setBio(
            request.bio() == null
                ? ""
                : request.bio().trim()
        );

        user.getInterests().clear();

        user.getInterests().addAll(
            selectedInterests
        );

        user.getPreferredWorlds().clear();

        user.getPreferredWorlds().addAll(
            request.preferredWorlds()
        );

        user.setAdventurePreference(
            request.adventurePreference()
        );

        user.setAdventureMinutes(
            request.adventureMinutes()
        );

        user.setOnboardingCompleted(true);

        User updatedUser =
                userRepository.save(user);

        return mapToResponse(updatedUser);
    }

    // Find authenticated user

    private User findUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    )
                );
    }

    // Convert entity into response DTO

    private OnboardingResponse mapToResponse(
            User user) {

        List<InterestResponse> interests =
                user.getInterests()
                    .stream()
                    .sorted(
                        Comparator.comparing(
                            Interest::getName
                        )
                    )
                    .map(interest ->
                        new InterestResponse(
                            interest.getId(),
                            interest.getName()
                        )
                    )
                    .toList();

        return new OnboardingResponse(
            user.getId(),
            user.getCountry(),
            user.getLanguage(),
            user.getBio(),
            interests,
            new HashSet<>(
                user.getPreferredWorlds()
            ),
            user.getAdventurePreference(),
            user.getAdventureMinutes(),
            user.isOnboardingCompleted()
        );
    }
}