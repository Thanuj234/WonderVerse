package com.wonderverse.dto;

import java.time.LocalDateTime;
import java.util.List;

public record PassportResponse(

    Long userId,

    String fullName,

    String username,

    String country,

    String profileImageUrl,

    LocalDateTime memberSince,

    int totalXp,

    int level,

    String explorerTitle,

    int currentLevelXp,

    int nextLevelXp,

    int xpToNextLevel,

    int levelProgress,

    long completedAdventures,

    long ongoingAdventures,

    long cancelledAdventures,

    long unlockedBadges,

    int totalBadges,

    List<BadgeResponse> badges,

    List<UserAdventureResponse> timeline

) {
}