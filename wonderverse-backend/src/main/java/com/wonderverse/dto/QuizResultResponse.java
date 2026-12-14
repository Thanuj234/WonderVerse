package com.wonderverse.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.wonderverse.enums.TopicCategory;

public record QuizResultResponse(

    Long attemptId,

    TopicCategory category,

    int score,

    int totalQuestions,

    int percentage,

    int previousBestScore,

    int bestScore,

    int xpEarned,

    int totalUserXp,

    LocalDateTime attemptedAt,

    List<AnswerReview> review

) {

    public record AnswerReview(

        Long questionId,

        String question,

        String selectedOption,

        String correctOption,

        String correctAnswer,

        boolean correct,

        String explanation

    ) {
    }

    public record History(

        Long attemptId,

        TopicCategory category,

        int score,

        int totalQuestions,

        int xpEarned,

        LocalDateTime attemptedAt

    ) {
    }
}