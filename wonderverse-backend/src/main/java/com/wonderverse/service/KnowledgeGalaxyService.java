package com.wonderverse.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.wonderverse.dto.KnowledgeGalaxyResponse;
import com.wonderverse.dto.KnowledgeTopicResponse;
import com.wonderverse.dto.TopicConnectionResponse;
import com.wonderverse.repository.TopicConnectionRepository;

@Service
public class KnowledgeGalaxyService {

    private final KnowledgeTopicService topicService;

    private final TopicConnectionRepository connectionRepository;

    public KnowledgeGalaxyService(
        KnowledgeTopicService topicService,
        TopicConnectionRepository connectionRepository
    ) {

        this.topicService = topicService;

        this.connectionRepository = connectionRepository;
    }

    @Transactional(readOnly = true)
    public KnowledgeGalaxyResponse getGalaxy() {

        List<KnowledgeTopicResponse> topics =
            topicService.getTopics(null, null);

        List<TopicConnectionResponse> connections =
            connectionRepository
                .findAllActiveConnections()

                .stream()

                .map(connection ->
                    new TopicConnectionResponse(

                        connection.getId(),

                        connection
                            .getSourceTopic()
                            .getId(),

                        connection
                            .getTargetTopic()
                            .getId(),

                        connection.getRelationship()
                    )
                )

                .toList();

        return new KnowledgeGalaxyResponse(

            topics,

            connections,

            topics.size(),

            connections.size()
        );
    }
}