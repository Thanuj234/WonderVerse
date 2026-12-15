package com.wonderverse.service;

import java.util.EnumMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.ReactionResponse;
import com.wonderverse.entity.Post;
import com.wonderverse.entity.PostReaction;
import com.wonderverse.entity.User;
import com.wonderverse.enums.ReactionType;
import com.wonderverse.repository.PostReactionRepository;
import com.wonderverse.repository.PostRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class ReactionService {
    private final NotificationService notifications;

    private final PostReactionRepository reactionRepository;

    private final PostRepository postRepository;

    private final UserRepository userRepository;

    private final EntityManager entityManager;

    public ReactionService(
            NotificationService notifications,
            PostReactionRepository reactionRepository,
            PostRepository postRepository,
            UserRepository userRepository,
            EntityManager entityManager) {
        this.notifications = notifications;

        this.reactionRepository = reactionRepository;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.entityManager = entityManager;
    }

    // 1. Add or change a reaction

    @Transactional
    public ReactionResponse addReaction(
            Long postId,
            String email,
            ReactionType reactionType) {

        Post post = lockPost(postId);

        User user = findUser(email);

        Optional<PostReaction> existingReaction =
            reactionRepository.findByPostIdAndUserId(
                postId,
                user.getId()
            );

        PostReaction reaction;

        if (existingReaction.isPresent()) {

            reaction = existingReaction.get();

            reaction.setReactionType(reactionType);

        } else {

            reaction = new PostReaction();

            reaction.setPost(post);

            reaction.setUser(user);

            reaction.setReactionType(reactionType);
        }

        reactionRepository.saveAndFlush(reaction);
        if (existingReaction.isEmpty()) notifications.emit(post.getUser().getId(), user.getId(), "SOCIAL", user.getFullName()+" reacted to your post", "/posts/"+postId);

        return buildResponse(postId, user.getId());
    }

    // 2. Remove a reaction

    @Transactional
    public ReactionResponse removeReaction(
            Long postId,
            String email) {

        lockPost(postId);

        User user = findUser(email);

        reactionRepository
            .findByPostIdAndUserId(
                postId,
                user.getId()
            )
            .ifPresent(reactionRepository::delete);

        reactionRepository.flush();

        return buildResponse(postId, user.getId());
    }

    // 3. Retrieve reaction summary

    @Transactional(readOnly = true)
    public ReactionResponse getReactions(
            Long postId,
            String email) {

        if (!postRepository.existsById(postId)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Post not found"
            );
        }

        User user = findUser(email);

        return buildResponse(postId, user.getId());
    }

    // Find authenticated user

    private User findUser(String email) {

        return userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Lock the post during reaction changes

    private Post lockPost(Long postId) {

        Post post = entityManager.find(
            Post.class,
            postId,
            LockModeType.PESSIMISTIC_WRITE
        );

        if (post == null) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Post not found"
            );
        }

        return post;
    }

    // Build reaction summary

    private ReactionResponse buildResponse(
            Long postId,
            Long userId) {

        Map<ReactionType, Long> counts =
            new EnumMap<>(ReactionType.class);

        // Initialize all reaction types with zero

        for (ReactionType type : ReactionType.values()) {

            counts.put(type, 0L);
        }

        // Retrieve actual reaction counts

        for (Object[] row :
                reactionRepository.countReactionsByType(postId)) {

            ReactionType type =
                (ReactionType) row[0];

            Long count =
                ((Number) row[1]).longValue();

            counts.put(type, count);
        }

        // Calculate total reactions

        long total = counts.values()
            .stream()
            .mapToLong(Long::longValue)
            .sum();

        // Retrieve current user's reaction

        ReactionType myReaction =
            reactionRepository
                .findByPostIdAndUserId(postId, userId)
                .map(PostReaction::getReactionType)
                .orElse(null);

        return new ReactionResponse(
            postId,
            total,
            counts,
            myReaction
        );
    }
}