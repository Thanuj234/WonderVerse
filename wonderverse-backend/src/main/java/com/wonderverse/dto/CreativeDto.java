package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.CreativeCategory;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CreativeDto {

    public record Prompt(
        Long id,
        String title,
        CreativeCategory category,
        String description,
        int durationMinutes,
        int xpReward,
        boolean completed
    ) {}

    public record CompletionRequest(

        @NotBlank
        @Size(min = 10, max = 2000)
        String reflection

    ) {}

    public record Completion(
        Long id,
        Long promptId,
        String title,
        String reflection,
        int xpEarned,
        LocalDateTime completedAt
    ) {}

    public record CompletionResult(
        int xpEarned,
        int totalUserXp,
        boolean alreadyCompleted
    ) {}

    public record CreationRequest(

        @NotBlank
        @Size(max = 150)
        String title,

        @NotNull
        CreativeCategory category,

        @NotBlank
        @Size(max = 1800)
        String description,

        @Size(max = 1000)
        String imageUrl

    ) {}

    public record CreationResponse(
        Long id,
        Long userId,
        String fullName,
        String username,
        String profileImageUrl,
        String title,
        CreativeCategory category,
        String description,
        String imageUrl,
        boolean published,
        boolean ownedByMe,
        LocalDateTime createdAt
    ) {}

    public record JournalRequest(

        @NotBlank
        @Size(max = 150)
        String title,

        @NotBlank
        @Size(max = 3000)
        String content

    ) {}

    public record JournalResponse(
        Long id,
        String title,
        String content,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
    ) {}
}