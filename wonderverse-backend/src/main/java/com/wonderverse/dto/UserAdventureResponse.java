package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.AdventureStatus;

public record UserAdventureResponse(

    Long id,

    Long questId,

    String title,

    String description,

    String instructions,

    String category,

    AdventurePreference environment,

    int durationMinutes,

    AdventureStatus status,

    String reflection,

    String imageUrl,

    int rewardXp,

    int xpEarned,

    LocalDateTime startedAt,

    LocalDateTime completedAt,

    LocalDateTime cancelledAt,

    int totalUserXp

) {
}