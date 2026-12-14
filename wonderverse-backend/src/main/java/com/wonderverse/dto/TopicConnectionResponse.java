package com.wonderverse.dto;

public record TopicConnectionResponse(

    Long id,

    Long sourceTopicId,

    Long targetTopicId,

    String relationship

) {
}