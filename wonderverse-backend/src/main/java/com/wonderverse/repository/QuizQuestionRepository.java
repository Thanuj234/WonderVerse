package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.QuizQuestion;
import com.wonderverse.enums.TopicCategory;

public interface QuizQuestionRepository
        extends JpaRepository<QuizQuestion, Long> {

    List<QuizQuestion>
        findByCategoryAndActiveTrueOrderByIdAsc(
            TopicCategory category
        );

    boolean existsByQuestion(String question);
}