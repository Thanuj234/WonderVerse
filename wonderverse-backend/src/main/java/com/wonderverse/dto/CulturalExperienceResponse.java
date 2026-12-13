package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.CulturalExperienceType;

public record CulturalExperienceResponse(

    Long id,

    String countryCode,

    CulturalExperienceType type,

    String title,

    String description,

    String content,

    int durationMinutes,

    boolean completed,

    String reflection,

    LocalDateTime completedAt

) {
}