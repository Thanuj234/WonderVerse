package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.JoyMood;

public record JoyActivityResponse(

    Long id,

    String title,

    String description,

    JoyMood mood,

    int durationMinutes,

    int xpReward,

    boolean completed,

    LocalDateTime completedAt

) {

    public record Completion(

        Long activityId,

        String title,

        int xpEarned,

        int totalUserXp,

        boolean alreadyCompleted,

        LocalDateTime completedAt

    ) {
    }

    public record History(

        Long id,

        Long activityId,

        String title,

        JoyMood mood,

        int xpEarned,

        LocalDateTime completedAt

    ) {
    }
}