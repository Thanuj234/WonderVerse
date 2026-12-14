package com.wonderverse.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.JoyActivityResponse;
import com.wonderverse.entity.JoyActivity;
import com.wonderverse.entity.JoyCompletion;
import com.wonderverse.entity.User;
import com.wonderverse.enums.JoyMood;
import com.wonderverse.repository.JoyActivityRepository;
import com.wonderverse.repository.JoyCompletionRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class JoyService {

    private final UserRepository userRepository;

    private final JoyActivityRepository activityRepository;

    private final JoyCompletionRepository completionRepository;

    private final EntityManager entityManager;

    public JoyService(
        UserRepository userRepository,
        JoyActivityRepository activityRepository,
        JoyCompletionRepository completionRepository,
        EntityManager entityManager
    ) {

        this.userRepository = userRepository;
        this.activityRepository = activityRepository;
        this.completionRepository = completionRepository;
        this.entityManager = entityManager;
    }

    // Get all activities or filter by mood

    @Transactional(readOnly = true)
    public List<JoyActivityResponse> getActivities(
        String email,
        JoyMood mood
    ) {

        User user = findUser(email);

        List<JoyActivity> activities;

        if (mood == null) {

            activities =
                activityRepository
                    .findByActiveTrueOrderByIdAsc();

        } else {

            activities =
                activityRepository
                    .findByMoodAndActiveTrueOrderByIdAsc(mood);
        }

        Map<Long, JoyCompletion> completed =
            completionRepository
                .findByUserIdOrderByCompletedAtDesc(
                    user.getId()
                )
                .stream()
                .collect(Collectors.toMap(
                    item -> item.getActivity().getId(),
                    item -> item
                ));

        return activities.stream()

            .map(activity -> {

                JoyCompletion completion =
                    completed.get(activity.getId());

                return new JoyActivityResponse(

                    activity.getId(),

                    activity.getTitle(),

                    activity.getDescription(),

                    activity.getMood(),

                    activity.getDurationMinutes(),

                    activity.getXpReward(),

                    completion != null,

                    completion == null
                        ? null
                        : completion.getCompletedAt()
                );
            })

            .toList();
    }

    // Complete an activity and award XP

    @Transactional
    public JoyActivityResponse.Completion completeActivity(
        String email,
        Long activityId
    ) {

        // Lock the user before checking existing completions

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

        JoyActivity activity =
            activityRepository.findById(activityId)

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Activity not found"
                    )
                );

        // Prevent duplicate XP rewards

        JoyCompletion existing =
            completionRepository
                .findByUserIdAndActivityId(
                    user.getId(),
                    activityId
                )
                .orElse(null);

        if (existing != null) {

            return new JoyActivityResponse.Completion(

                activityId,

                activity.getTitle(),

                0,

                user.getXp(),

                true,

                existing.getCompletedAt()
            );
        }

        if (!activity.isActive()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "This activity is unavailable"
            );
        }

        JoyCompletion completion = new JoyCompletion();

        completion.setUser(user);

        completion.setActivity(activity);

        completion.setXpEarned(
            activity.getXpReward()
        );

        user.setXp(
            Math.addExact(
                user.getXp(),
                activity.getXpReward()
            )
        );

        userRepository.save(user);

        JoyCompletion saved =
            completionRepository.saveAndFlush(completion);

        return new JoyActivityResponse.Completion(

            activityId,

            activity.getTitle(),

            saved.getXpEarned(),

            user.getXp(),

            false,

            saved.getCompletedAt()
        );
    }

    // Retrieve personal activity history

    @Transactional(readOnly = true)
    public List<JoyActivityResponse.History> getHistory(
        String email
    ) {

        User user = findUser(email);

        return completionRepository

            .findByUserIdOrderByCompletedAtDesc(
                user.getId()
            )

            .stream()

            .map(item ->
                new JoyActivityResponse.History(

                    item.getId(),

                    item.getActivity().getId(),

                    item.getActivity().getTitle(),

                    item.getActivity().getMood(),

                    item.getXpEarned(),

                    item.getCompletedAt()
                )
            )

            .toList();
    }

    private User findUser(String email) {

        return userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }
}