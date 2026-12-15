package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CreativeCompletion;

public interface CreativeCompletionRepository
        extends JpaRepository<CreativeCompletion, Long> {

    Optional<CreativeCompletion> findByUserIdAndPromptId(
        Long userId,
        Long promptId
    );

    @EntityGraph(attributePaths = "prompt")
    List<CreativeCompletion>
        findByUserIdOrderByCompletedAtDesc(Long userId);
}