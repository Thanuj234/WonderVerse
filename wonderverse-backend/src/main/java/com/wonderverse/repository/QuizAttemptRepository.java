package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.wonderverse.entity.QuizAttempt;
import com.wonderverse.enums.TopicCategory;

public interface QuizAttemptRepository
        extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt>
        findByUserIdOrderByAttemptedAtDescIdDesc(
            Long userId
        );

    @Query("""
        SELECT COALESCE(MAX(a.score), 0)
        FROM QuizAttempt a
        WHERE a.user.id = :userId
        AND a.category = :category
        """)
    Integer findBestScore(
        @Param("userId") Long userId,
        @Param("category") TopicCategory category
    );
}