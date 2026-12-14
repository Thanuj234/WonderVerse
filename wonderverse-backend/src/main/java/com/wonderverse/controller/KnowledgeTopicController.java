package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.KnowledgeTopicResponse;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.service.KnowledgeTopicService;

@RestController
@RequestMapping("/api/curiosity")
public class KnowledgeTopicController {

    private final KnowledgeTopicService service;

    public KnowledgeTopicController(
        KnowledgeTopicService service
    ) {
        this.service = service;
    }

    // Get all topics, filter and search

    @GetMapping("/topics")
    public ResponseEntity<List<KnowledgeTopicResponse>>
            getTopics(

                @RequestParam(required = false)
                TopicCategory category,

                @RequestParam(required = false)
                String keyword

            ) {

        return ResponseEntity.ok(
            service.getTopics(category, keyword)
        );
    }

    // Get single topic

    @GetMapping("/topics/{slug}")
    public ResponseEntity<KnowledgeTopicResponse>
            getTopic(@PathVariable String slug) {

        return ResponseEntity.ok(
            service.getTopic(slug)
        );
    }

    // Daily discovery

    @GetMapping("/daily")
    public ResponseEntity<KnowledgeTopicResponse>
            getDailyDiscovery() {

        return ResponseEntity.ok(
            service.getDailyDiscovery()
        );
    }

    // Related topics

    @GetMapping("/topics/{slug}/related")
    public ResponseEntity<List<KnowledgeTopicResponse>>
            getRelatedTopics(@PathVariable String slug) {

        return ResponseEntity.ok(
            service.getRelatedTopics(slug)
        );
    }

    // Available categories

    @GetMapping("/categories")
    public ResponseEntity<TopicCategory[]>
            getCategories() {

        return ResponseEntity.ok(
            TopicCategory.values()
        );
    }
}