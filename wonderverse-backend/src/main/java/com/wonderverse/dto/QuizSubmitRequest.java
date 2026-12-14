package com.wonderverse.dto;

import java.util.Map;

import com.wonderverse.enums.TopicCategory;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record QuizSubmitRequest(

    @NotNull(message = "Category is required")
    TopicCategory category,

    @NotNull(message = "Answers are required")
    @Size(
        min = 5,
        max = 5,
        message = "Exactly five answers are required"
    )
    Map<Long, String> answers

) {
}