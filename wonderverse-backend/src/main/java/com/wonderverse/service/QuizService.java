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
    private record Round(List<Long> ids, long expiresAt) {}
    private final Map<String, Round> rounds = new java.util.LinkedHashMap<>();
    private synchronized List<QuizQuestion> startRound(String email, TopicCategory category) {
        String key = email + "|" + category.name();
        long now = System.currentTimeMillis();
        Round previous = rounds.get(key);
        rounds.entrySet().removeIf(e -> e.getValue().expiresAt() < now);
        List<QuizQuestion> pool = new ArrayList<>(questionRepository.findByCategoryAndActiveTrueOrderByIdAsc(category));
        if (previous != null && pool.size() >= QUESTION_COUNT * 2) pool.removeIf(q -> previous.ids().contains(q.getId()));
        if (pool.size() < QUESTION_COUNT) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz unavailable");
        java.util.Collections.shuffle(pool);
        List<QuizQuestion> chosen = List.copyOf(pool.subList(0, QUESTION_COUNT));
        if (rounds.size() >= 5000) rounds.remove(rounds.keySet().iterator().next());
        rounds.put(key, new Round(chosen.stream().map(QuizQuestion::getId).toList(), now + 3600000));
        return chosen;
    }
    private synchronized List<QuizQuestion> submittedRound(String email, TopicCategory category) {
        Round round = rounds.get(email + "|" + category.name());
        if (round == null || round.expiresAt() < System.currentTimeMillis()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Round expired. Start a new quiz.");
        List<QuizQuestion> result = questionRepository.findAllById(round.ids());
        if (result.size() != QUESTION_COUNT || result.stream().anyMatch(q -> !q.isActive() || q.getCategory() != category)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Start a new quiz.");
        return result;
    }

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
        TopicCategory category, String email
    ) {

        return startRound(email, category)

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
            submittedRound(email, request.category());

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