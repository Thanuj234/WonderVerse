package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.QuizQuestionResponse;
import com.wonderverse.dto.QuizResultResponse;
import com.wonderverse.dto.QuizSubmitRequest;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.service.QuizService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/curiosity/quiz")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {

        this.quizService = quizService;
    }

    // Retrieve quiz questions

    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestionResponse>>
            getQuestions(

                @RequestParam TopicCategory category, Authentication authentication
            ) {

        return ResponseEntity.ok(

            quizService.getQuestions(category, authentication.getName())
        );
    }

    // Submit quiz

    @PostMapping("/submit")
    public ResponseEntity<QuizResultResponse>
            submitQuiz(

                @Valid @RequestBody QuizSubmitRequest request,

                Authentication authentication
            ) {

        return ResponseEntity.ok(

            quizService.submitQuiz(

                authentication.getName(),

                request
            )
        );
    }

    // Retrieve personal quiz history

    @GetMapping("/history")
    public ResponseEntity<List<QuizResultResponse.History>>
            getHistory(

                Authentication authentication
            ) {

        return ResponseEntity.ok(

            quizService.getHistory(
                authentication.getName()
            )
        );
    }
}