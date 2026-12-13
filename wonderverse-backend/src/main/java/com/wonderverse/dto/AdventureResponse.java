package com.wonderverse.dto;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.Mood;

public record AdventureResponse(

    Long id,

    String title,

    String description,

    String instructions,

    String category,

    Mood mood,

    AdventurePreference environment,

    int durationMinutes,

    int xpReward,

    String safetyTip,

    int matchScore

) {
}