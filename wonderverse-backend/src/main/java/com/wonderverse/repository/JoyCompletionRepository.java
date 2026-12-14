package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.JoyCompletion;

public interface JoyCompletionRepository
        extends JpaRepository<JoyCompletion, Long> {

    Optional<JoyCompletion>
        findByUserIdAndActivityId(
            Long userId,
            Long activityId
        );

    @EntityGraph(attributePaths = {"activity"})
    List<JoyCompletion>
        findByUserIdOrderByCompletedAtDesc(
            Long userId
        );
}