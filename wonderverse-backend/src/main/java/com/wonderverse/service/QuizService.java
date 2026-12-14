package com.wonderverse.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.QuizQuestionResponse;
import com.wonderverse.dto.QuizResultResponse;
import com.wonderverse.dto.QuizSubmitRequest;
import com.wonderverse.entity.QuizAttempt;
import com.wonderverse.entity.QuizQuestion;
import com.wonderverse.entity.User;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.repository.QuizAttemptRepository;
import com.wonderverse.repository.QuizQuestionRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class QuizService {

    private static final int QUESTION_COUNT = 5;

    private static final int XP_PER_ANSWER = 10;

    private final UserRepository userRepository;

    private final QuizQuestionRepository questionRepository;

    private final QuizAttemptRepository attemptRepository;

    private final EntityManager entityManager;

    public QuizService(
        UserRepository userRepository,
        QuizQuestionRepository questionRepository,
        QuizAttemptRepository attemptRepository,
        EntityManager entityManager
    ) {

        this.userRepository = userRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.entityManager = entityManager;
    }

    // Retrieve quiz questions without correct answers

    @Transactional(readOnly = true)
    public List<QuizQuestionResponse> getQuestions(
        TopicCategory category
    ) {

        return loadQuestions(category)

            .stream()

            .map(question ->
                new QuizQuestionResponse(

                    question.getId(),

                    question.getCategory(),

                    question.getQuestion(),

                    Map.of(
                        "A", question.getOptionA(),
                        "B", question.getOptionB(),
                        "C", question.getOptionC(),
                        "D", question.getOptionD()
                    )
                )
            )

            .toList();
    }

    // Evaluate quiz and award XP

    @Transactional
    public QuizResultResponse submitQuiz(
        String email,
        QuizSubmitRequest request
    ) {

        // Lock user before reading previous scores

        User user = entityManager.createQuery(

            "SELECT u FROM User u WHERE u.email = :email",

            User.class

        )

        .setParameter("email", email)

        .setLockMode(LockModeType.PESSIMISTIC_WRITE)

        .getResultList()

        .stream()

        .findFirst()

        .orElseThrow(() ->
            new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found"
            )
        );

        List<QuizQuestion> questions =
            loadQuestions(request.category());

        Set<Long> expectedIds = questions.stream()

            .map(QuizQuestion::getId)

            .collect(Collectors.toSet());

        // Reject missing or unrelated question IDs

        if (!expectedIds.equals(
                request.answers().keySet()
        )) {

            throw new ResponseStatusException(

                HttpStatus.BAD_REQUEST,

                "Submitted questions do not match this quiz"
            );
        }

        int score = 0;

        List<QuizResultResponse.AnswerReview> review =
            new ArrayList<>();

        for (QuizQuestion question : questions) {

            String selected = request.answers()
                .get(question.getId());

            if (
                selected == null ||
                !Set.of("A", "B", "C", "D").contains(selected)
            ) {

                throw new ResponseStatusException(

                    HttpStatus.BAD_REQUEST,

                    "Invalid answer option"
                );
            }

            boolean correct = question
                .getCorrectOption()
                .equals(selected);

            if (correct) {
                score++;
            }

            review.add(

                new QuizResultResponse.AnswerReview(

                    question.getId(),

                    question.getQuestion(),

                    selected,

                    question.getCorrectOption(),

                    getCorrectAnswer(question),

                    correct,

                    question.getExplanation()
                )
            );
        }

        // Retrieve previous best score

        int previousBest = attemptRepository.findBestScore(

            user.getId(),

            request.category()
        );

        int bestScore = Math.max(
            previousBest,
            score
        );

        // Award XP only for score improvement

        int xpEarned = Math.max(
            0,
            score - previousBest
        ) * XP_PER_ANSWER;

        user.setXp(
            Math.addExact(user.getXp(), xpEarned)
        );

        userRepository.save(user);

        // Store quiz attempt

        QuizAttempt attempt = new QuizAttempt();

        attempt.setUser(user);

        attempt.setCategory(request.category());

        attempt.setScore(score);

        attempt.setTotalQuestions(questions.size());

        attempt.setXpEarned(xpEarned);

        QuizAttempt savedAttempt =
            attemptRepository.saveAndFlush(attempt);

        int percentage =
            score * 100 / questions.size();

        return new QuizResultResponse(

            savedAttempt.getId(),

            request.category(),

            score,

            questions.size(),

            percentage,

            previousBest,

            bestScore,

            xpEarned,

            user.getXp(),

            savedAttempt.getAttemptedAt(),

            review
        );
    }

    // Retrieve authenticated user's quiz history

    @Transactional(readOnly = true)
    public List<QuizResultResponse.History> getHistory(
        String email
    ) {

        User user = userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );

        return attemptRepository

            .findByUserIdOrderByAttemptedAtDescIdDesc(
                user.getId()
            )

            .stream()

            .map(attempt ->
                new QuizResultResponse.History(

                    attempt.getId(),

                    attempt.getCategory(),

                    attempt.getScore(),

                    attempt.getTotalQuestions(),

                    attempt.getXpEarned(),

                    attempt.getAttemptedAt()
                )
            )

            .toList();
    }

    // Load five active questions for the category

    private List<QuizQuestion> loadQuestions(
        TopicCategory category
    ) {

        List<QuizQuestion> questions =
            questionRepository

                .findByCategoryAndActiveTrueOrderByIdAsc(
                    category
                )

                .stream()

                .limit(QUESTION_COUNT)

                .toList();

        if (questions.size() != QUESTION_COUNT) {

            throw new ResponseStatusException(

                HttpStatus.NOT_FOUND,

                "Quiz is not available for this category"
            );
        }

        return questions;
    }

    private String getCorrectAnswer(
        QuizQuestion question
    ) {

        return switch (question.getCorrectOption()) {

            case "A" -> question.getOptionA();

            case "B" -> question.getOptionB();

            case "C" -> question.getOptionC();

            case "D" -> question.getOptionD();

            default -> throw new IllegalStateException(
                "Invalid correct option in database"
            );
        };
    }
}