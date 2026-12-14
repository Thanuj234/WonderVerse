package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.TopicCategory;

public record JournalResponse(

    Long id,

    Long topicId,

    String title,

    String slug,

    TopicCategory category,

    String summary,

    String reflection,

    LocalDateTime createdAt,

    LocalDateTime updatedAt

) {
}