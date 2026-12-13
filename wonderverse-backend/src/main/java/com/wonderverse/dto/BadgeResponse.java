package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.BadgeType;

public record BadgeResponse(

    BadgeType type,

    String title,

    String description,

    String icon,

    String color,

    boolean unlocked,

    LocalDateTime unlockedAt

) {
}