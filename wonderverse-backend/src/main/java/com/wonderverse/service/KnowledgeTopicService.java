package com.wonderverse.service;

import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Locale;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.KnowledgeTopicResponse;
import com.wonderverse.entity.KnowledgeTopic;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.repository.KnowledgeTopicRepository;

@Service
public class KnowledgeTopicService {

    private final KnowledgeTopicRepository repository;

    public KnowledgeTopicService(
        KnowledgeTopicRepository repository
    ) {
        this.repository = repository;
    }

    // Get topics with optional category and keyword

    @Transactional(readOnly = true)
    public List<KnowledgeTopicResponse> getTopics(
        TopicCategory category,
        String keyword
    ) {

        List<KnowledgeTopic> topics;

        if (category == null) {

            topics =
                repository.findByActiveTrueOrderByIdAsc();

        } else {

            topics =
                repository
                    .findByCategoryAndActiveTrueOrderByIdAsc(
                        category
                    );
        }

        String search = keyword == null
            ? ""
            : keyword.trim().toLowerCase(Locale.ROOT);

        return topics.stream()

            .filter(topic ->

                search.isEmpty()

                || topic.getTitle()
                    .toLowerCase(Locale.ROOT)
                    .contains(search)

                || topic.getSummary()
                    .toLowerCase(Locale.ROOT)
                    .contains(search)

                || topic.getCategory()
                    .name()
                    .toLowerCase(Locale.ROOT)
                    .contains(search)

            )

            .map(this::mapToResponse)

            .toList();
    }

    // Get individual topic

    @Transactional(readOnly = true)
    public KnowledgeTopicResponse getTopic(String slug) {

        KnowledgeTopic topic = repository
            .findBySlugAndActiveTrue(slug)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Knowledge topic not found"
                )
            );

        return mapToResponse(topic);
    }

    // Daily discovery

    @Transactional(readOnly = true)
    public KnowledgeTopicResponse getDailyDiscovery() {

        List<KnowledgeTopic> topics =
            repository.findByActiveTrueOrderByIdAsc();

        if (topics.isEmpty()) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "No knowledge topics available"
            );
        }

        long dayNumber = LocalDate
            .now(ZoneOffset.UTC)
            .toEpochDay();

        int index = Math.floorMod(
            dayNumber,
            topics.size()
        );

        return mapToResponse(topics.get(index));
    }

    // Get related topics from the same category

    @Transactional(readOnly = true)
    public List<KnowledgeTopicResponse> getRelatedTopics(
        String slug
    ) {

        KnowledgeTopic current = repository
            .findBySlugAndActiveTrue(slug)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Knowledge topic not found"
                )
            );

        return repository

            .findByCategoryAndActiveTrueOrderByIdAsc(
                current.getCategory()
            )

            .stream()

            .filter(topic ->
                !topic.getId().equals(current.getId())
            )

            .limit(4)

            .map(this::mapToResponse)

            .toList();
    }

    // Entity to DTO conversion

    private KnowledgeTopicResponse mapToResponse(
        KnowledgeTopic topic
    ) {

        return new KnowledgeTopicResponse(

            topic.getId(),

            topic.getTitle(),

            topic.getSlug(),

            topic.getCategory(),

            topic.getSummary(),

            topic.getContent(),

            topic.getFunFact(),

            topic.getSourceUrl(),

            topic.getReadingMinutes()
        );
    }
}