package com.wonderverse.dto;

import com.wonderverse.enums.TopicCategory;

public record KnowledgeTopicResponse(

    Long id,

    String title,

    String slug,

    TopicCategory category,

    String summary,

    String content,

    String funFact,

    String sourceUrl,

    int readingMinutes

) {
}