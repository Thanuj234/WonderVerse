package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.KnowledgeTopic;
import com.wonderverse.enums.TopicCategory;

public interface KnowledgeTopicRepository
        extends JpaRepository<KnowledgeTopic, Long> {

    boolean existsBySlug(String slug);

    Optional<KnowledgeTopic> findBySlugAndActiveTrue(
        String slug
    );

    List<KnowledgeTopic> findByActiveTrueOrderByIdAsc();

    List<KnowledgeTopic>
        findByCategoryAndActiveTrueOrderByIdAsc(
            TopicCategory category
        );
}