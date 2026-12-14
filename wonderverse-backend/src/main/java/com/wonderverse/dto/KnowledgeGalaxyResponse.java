package com.wonderverse.dto;

import java.util.List;

public record KnowledgeGalaxyResponse(

    List<KnowledgeTopicResponse> topics,

    List<TopicConnectionResponse> connections,

    int totalTopics,

    int totalConnections

) {
}