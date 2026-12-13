package com.wonderverse.service;

import java.net.URI;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.CompleteAdventureRequest;
import com.wonderverse.dto.UserAdventureResponse;
import com.wonderverse.entity.AdventureQuest;
import com.wonderverse.entity.User;
import com.wonderverse.entity.UserAdventure;
import com.wonderverse.enums.AdventureStatus;
import com.wonderverse.repository.AdventureQuestRepository;
import com.wonderverse.repository.UserAdventureRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class UserAdventureService {

    private final UserRepository userRepository;

    private final AdventureQuestRepository questRepository;

    private final UserAdventureRepository adventureRepository;

    private final EntityManager entityManager;

    public UserAdventureService(
            UserRepository userRepository,
            AdventureQuestRepository questRepository,
            UserAdventureRepository adventureRepository,
            EntityManager entityManager) {

        this.userRepository = userRepository;
        this.questRepository = questRepository;
        this.adventureRepository = adventureRepository;
        this.entityManager = entityManager;
    }

    // Start an adventure

    @Transactional
    public UserAdventureResponse startAdventure(
            String email,
            Long questId) {

        User user = lockUser(email);

        AdventureQuest quest = questRepository
            .findById(questId)
            .filter(AdventureQuest::isActive)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Adventure quest not found"
                )
            );

        UserAdventure existing = adventureRepository
            .findByUserIdAndQuestId(
                user.getId(),
                questId
            )
            .orElse(null);

        if (existing != null) {

            if (existing.getStatus()
                    == AdventureStatus.COMPLETED) {

                throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already completed this adventure"
                );
            }

            if (existing.getStatus()
                    == AdventureStatus.IN_PROGRESS) {

                return mapToResponse(existing);
            }

            // Restart a cancelled adventure

            existing.setStatus(
                AdventureStatus.IN_PROGRESS
            );

            existing.setStartedAt(LocalDateTime.now());
            existing.setCancelledAt(null);
            existing.setCompletedAt(null);
            existing.setReflection(null);
            existing.setImageUrl(null);
            existing.setXpEarned(0);
            existing.setRewardXp(quest.getXpReward());

            return mapToResponse(
                adventureRepository.save(existing)
            );
        }

        UserAdventure adventure = new UserAdventure();

        adventure.setUser(user);
        adventure.setQuest(quest);

        adventure.setStatus(
            AdventureStatus.IN_PROGRESS
        );

        adventure.setStartedAt(LocalDateTime.now());

        adventure.setRewardXp(quest.getXpReward());

        adventure.setXpEarned(0);

        return mapToResponse(
            adventureRepository.save(adventure)
        );
    }

    // Retrieve all personal adventures

    @Transactional(readOnly = true)
    public List<UserAdventureResponse> getMyAdventures(
            String email,
            AdventureStatus status) {

        User user = findUser(email);

        List<UserAdventure> adventures;

        if (status == null) {

            adventures = adventureRepository
                .findByUserIdOrderByStartedAtDesc(
                    user.getId()
                );

        } else {

            adventures = adventureRepository
                .findByUserIdAndStatusOrderByStartedAtDesc(
                    user.getId(),
                    status
                );
        }

        return adventures.stream()
            .map(this::mapToResponse)
            .toList();
    }

    // Retrieve a single personal adventure

    @Transactional(readOnly = true)
    public UserAdventureResponse getMyAdventure(
            String email,
            Long adventureId) {

        User user = findUser(email);

        UserAdventure adventure = findOwnedAdventure(
            adventureId,
            user.getId()
        );

        return mapToResponse(adventure);
    }

    // Complete adventure and reward XP

    @Transactional
    public UserAdventureResponse completeAdventure(
            String email,
            Long adventureId,
            CompleteAdventureRequest request) {

        User user = lockUser(email);

        UserAdventure adventure = findOwnedAdventure(
            adventureId,
            user.getId()
        );

        // Prevent duplicate XP rewards

        if (adventure.getStatus()
                == AdventureStatus.COMPLETED) {

            return mapToResponse(adventure);
        }

        if (adventure.getStatus()
                != AdventureStatus.IN_PROGRESS) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Only an active adventure can be completed"
            );
        }

        String reflection = request.reflection().trim();

        if (reflection.length() < 10) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Reflection must contain at least 10 characters"
            );
        }

        String imageUrl = validateImageUrl(
            request.imageUrl()
        );

        int reward = adventure.getRewardXp();

        adventure.setReflection(reflection);

        adventure.setImageUrl(imageUrl);

        adventure.setStatus(
            AdventureStatus.COMPLETED
        );

        adventure.setCompletedAt(
            LocalDateTime.now()
        );

        adventure.setXpEarned(reward);

        // Update user's total XP

        user.setXp(
            Math.addExact(user.getXp(), reward)
        );

        userRepository.save(user);

        adventureRepository.save(adventure);

        return mapToResponse(adventure);
    }

    // Cancel adventure

    @Transactional
    public UserAdventureResponse cancelAdventure(
            String email,
            Long adventureId) {

        User user = lockUser(email);

        UserAdventure adventure = findOwnedAdventure(
            adventureId,
            user.getId()
        );

        if (adventure.getStatus()
                == AdventureStatus.CANCELLED) {

            return mapToResponse(adventure);
        }

        if (adventure.getStatus()
                != AdventureStatus.IN_PROGRESS) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Completed adventures cannot be cancelled"
            );
        }

        adventure.setStatus(
            AdventureStatus.CANCELLED
        );

        adventure.setCancelledAt(
            LocalDateTime.now()
        );

        adventure.setXpEarned(0);

        return mapToResponse(
            adventureRepository.save(adventure)
        );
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

    // Lock user row during XP-related operations

    private User lockUser(String email) {

        return entityManager.createQuery(
                "SELECT u FROM User u WHERE u.email = :email",
                User.class
            )
            .setParameter("email", email)
            .setLockMode(
                LockModeType.PESSIMISTIC_WRITE
            )
            .getResultStream()
            .findFirst()
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Verify adventure ownership

    private UserAdventure findOwnedAdventure(
            Long adventureId,
            Long userId) {

        return adventureRepository
            .findByIdAndUserId(adventureId, userId)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Adventure not found"
                )
            );
    }

    // Validate optional HTTPS image URL

    private String validateImageUrl(String value) {

        if (value == null || value.isBlank()) {

            return null;
        }

        try {

            URI uri = URI.create(value.trim());

            if (!"https".equalsIgnoreCase(
                    uri.getScheme()
                )
                || uri.getHost() == null
                || uri.getUserInfo() != null) {

                throw new IllegalArgumentException();
            }

            return value.trim();

        } catch (IllegalArgumentException exception) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Image must use a valid HTTPS URL"
            );
        }
    }

    // Convert entity into response DTO

    private UserAdventureResponse mapToResponse(
            UserAdventure adventure) {

        AdventureQuest quest = adventure.getQuest();

        return new UserAdventureResponse(

            adventure.getId(),

            quest.getId(),

            quest.getTitle(),

            quest.getDescription(),

            quest.getInstructions(),

            quest.getCategory(),

            quest.getEnvironment(),

            quest.getDurationMinutes(),

            adventure.getStatus(),

            adventure.getReflection(),

            adventure.getImageUrl(),

            adventure.getRewardXp(),

            adventure.getXpEarned(),

            adventure.getStartedAt(),

            adventure.getCompletedAt(),

            adventure.getCancelledAt(),

            adventure.getUser().getXp()
        );
    }
}