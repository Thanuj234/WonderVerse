package com.wonderverse.dto;

import java.util.Map;

import com.wonderverse.enums.TopicCategory;

public record QuizQuestionResponse(

    Long id,

    TopicCategory category,

    String question,

    Map<String, String> options

) {
}