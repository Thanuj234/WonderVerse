package com.wonderverse.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.BadgeResponse;
import com.wonderverse.dto.PassportResponse;
import com.wonderverse.dto.UserAdventureResponse;
import com.wonderverse.entity.AdventureQuest;
import com.wonderverse.entity.User;
import com.wonderverse.entity.UserAdventure;
import com.wonderverse.entity.UserBadge;
import com.wonderverse.enums.AdventureStatus;
import com.wonderverse.enums.BadgeType;
import com.wonderverse.repository.UserAdventureRepository;
import com.wonderverse.repository.UserBadgeRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class PassportService {
    private final NotificationService notifications;

    private final UserBadgeRepository badgeRepository;

    private final UserAdventureRepository adventureRepository;

    private final LevelService levelService;

    private final EntityManager entityManager;

    public PassportService(
            NotificationService notifications,
            UserBadgeRepository badgeRepository,
            UserAdventureRepository adventureRepository,
            LevelService levelService,
            EntityManager entityManager) {
        this.notifications = notifications;

        this.badgeRepository = badgeRepository;

        this.adventureRepository = adventureRepository;

        this.levelService = levelService;

        this.entityManager = entityManager;
    }

    // Generate personal passport

    @Transactional
    public PassportResponse getMyPassport(
            String email) {

        User user = lockUser(email);

        List<UserAdventure> adventures =
            adventureRepository
                .findByUserIdOrderByStartedAtDesc(
                    user.getId()
                );

        List<UserAdventure> completed =
            adventures.stream()
                .filter(adventure ->
                    adventure.getStatus()
                        == AdventureStatus.COMPLETED
                )
                .sorted(
                    Comparator.comparing(
                        UserAdventure::getCompletedAt,
                        Comparator.nullsLast(
                            Comparator.reverseOrder()
                        )
                    )
                )
                .toList();

        long ongoingCount = adventures.stream()
            .filter(adventure ->
                adventure.getStatus()
                    == AdventureStatus.IN_PROGRESS
            )
            .count();

        long cancelledCount = adventures.stream()
            .filter(adventure ->
                adventure.getStatus()
                    == AdventureStatus.CANCELLED
            )
            .count();

        // Check and unlock eligible badges

        unlockEligibleBadges(user, completed);

        List<UserBadge> earnedBadges =
            badgeRepository
                .findByUserIdOrderByUnlockedAtDesc(
                    user.getId()
                );

        Map<BadgeType, UserBadge> earnedMap =
            new EnumMap<>(BadgeType.class);

        for (UserBadge badge : earnedBadges) {

            earnedMap.put(
                badge.getBadgeType(),
                badge
            );
        }

        List<BadgeResponse> badgeResponses =
            new ArrayList<>();

        // Return both locked and unlocked badges

        for (BadgeType type : BadgeType.values()) {

            UserBadge earned = earnedMap.get(type);

            badgeResponses.add(
                new BadgeResponse(

                    type,

                    type.getTitle(),

                    type.getDescription(),

                    type.getIcon(),

                    type.getColor(),

                    earned != null,

                    earned == null
                        ? null
                        : earned.getUnlockedAt()
                )
            );
        }

        int xp = user.getXp();

        List<UserAdventureResponse> timeline =
            completed.stream()
                .limit(20)
                .map(this::mapAdventure)
                .toList();

        return new PassportResponse(

            user.getId(),

            user.getFullName(),

            user.getUsername(),

            user.getCountry(),

            user.getProfileImageUrl(),

            user.getCreatedAt(),

            xp,

            levelService.calculateLevel(xp),

            levelService.getExplorerTitle(xp),

            levelService.getCurrentLevelXp(xp),

            levelService.getNextLevelXp(xp),

            levelService.getXpToNextLevel(xp),

            levelService.getLevelProgress(xp),

            completed.size(),

            ongoingCount,

            cancelledCount,

            earnedBadges.size(),

            BadgeType.values().length,

            badgeResponses,

            timeline
        );
    }

    // Check badge conditions

    private void unlockEligibleBadges(
            User user,
            List<UserAdventure> completed) {

        int xp = user.getXp();

        int completedCount = completed.size();

        boolean hasPhoto = completed.stream()
            .anyMatch(adventure ->

                adventure.getImageUrl() != null

                && !adventure.getImageUrl().isBlank()
            );

        long detailedReflections =
            completed.stream()
                .filter(adventure ->

                    adventure.getReflection() != null

                    && adventure.getReflection()
                        .trim().length() >= 100
                )
                .count();

        unlockBadge(
            user,
            BadgeType.FIRST_STEP,
            completedCount >= 1
        );

        unlockBadge(
            user,
            BadgeType.RISING_STAR,
            xp >= 100
        );

        unlockBadge(
            user,
            BadgeType.MEMORY_MAKER,
            hasPhoto
        );

        unlockBadge(
            user,
            BadgeType.ADVENTURER,
            completedCount >= 5
        );

        unlockBadge(
            user,
            BadgeType.PATHFINDER,
            completedCount >= 10
        );

        unlockBadge(
            user,
            BadgeType.XP_MASTER,
            xp >= 500
        );

        unlockBadge(
            user,
            BadgeType.STORY_KEEPER,
            detailedReflections >= 5
        );

        unlockBadge(
            user,
            BadgeType.LEGEND,
            xp >= 1000
        );
    }

    // Save badge only if not already unlocked

    private void unlockBadge(
            User user,
            BadgeType type,
            boolean eligible) {

        if (!eligible) {

            return;
        }

        boolean alreadyUnlocked =
            badgeRepository
                .existsByUserIdAndBadgeType(
                    user.getId(),
                    type
                );

        if (alreadyUnlocked) {

            return;
        }

        UserBadge badge = new UserBadge();

        badge.setUser(user);

        badge.setBadgeType(type);

        badgeRepository.save(badge);
        notifications.emit(user.getId(), null, "ACHIEVEMENTS", "Badge unlocked: "+type.name(), "/passport");
    }

    // Lock user to prevent concurrent duplicate badges

    private User lockUser(String email) {

        return entityManager.createQuery(

                "SELECT u FROM User u WHERE u.email = :email",

                User.class
            )
            .setParameter("email", email)
            .setLockMode(
                LockModeType.PESSIMISTIC_WRITE
            )
            .getResultList()
            .stream()
            .findFirst()
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Convert completed adventure into timeline DTO

    private UserAdventureResponse mapAdventure(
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