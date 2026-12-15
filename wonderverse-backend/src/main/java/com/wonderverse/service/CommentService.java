package com.wonderverse.service;

import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.CommentRequest;
import com.wonderverse.dto.CommentResponse;
import com.wonderverse.entity.Post;
import com.wonderverse.entity.PostComment;
import com.wonderverse.entity.User;
import com.wonderverse.repository.PostCommentRepository;
import com.wonderverse.repository.PostRepository;
import com.wonderverse.repository.UserRepository;

@Service
public class CommentService {
    private final NotificationService notifications;

    private final PostCommentRepository commentRepository;

    private final PostRepository postRepository;

    private final UserRepository userRepository;

    public CommentService(
            NotificationService notifications,
            PostCommentRepository commentRepository,
            PostRepository postRepository,
            UserRepository userRepository) {
        this.notifications = notifications;

        this.commentRepository = commentRepository;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    // 1. Create a new comment

    @Transactional
    public CommentResponse createComment(
            Long postId,
            String email,
            CommentRequest request) {

        Post post = findPost(postId);

        User user = findUser(email);

        PostComment comment = new PostComment();

        comment.setPost(post);

        comment.setUser(user);

        comment.setContent(
            request.content().trim()
        );

        PostComment savedComment =
            commentRepository.saveAndFlush(comment);
        notifications.emit(post.getUser().getId(), user.getId(), "SOCIAL", user.getFullName()+" commented on your post", "/posts/"+postId);

        return mapToResponse(
            savedComment,
            user.getId()
        );
    }

    // 2. Retrieve comments with pagination

    @Transactional(readOnly = true)
    public Page<CommentResponse> getComments(
            Long postId,
            String email,
            int page,
            int size) {

        findPost(postId);

        User user = findUser(email);

        if (page < 0 || size < 1 || size > 50) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid pagination values"
            );
        }

        return commentRepository
            .findByPostIdOrderByCreatedAtDescIdDesc(
                postId,
                PageRequest.of(page, size)
            )
            .map(comment ->
                mapToResponse(
                    comment,
                    user.getId()
                )
            );
    }

    // 3. Update an existing comment

    @Transactional
    public CommentResponse updateComment(
            Long postId,
            Long commentId,
            String email,
            CommentRequest request) {

        User user = findUser(email);

        PostComment comment =
            findComment(postId, commentId);

        validateOwnership(comment, user);

        comment.setContent(
            request.content().trim()
        );

        PostComment updatedComment =
            commentRepository.saveAndFlush(comment);

        return mapToResponse(
            updatedComment,
            user.getId()
        );
    }

    // 4. Delete a comment

    @Transactional
    public void deleteComment(
            Long postId,
            Long commentId,
            String email) {

        User user = findUser(email);

        PostComment comment =
            findComment(postId, commentId);

        validateOwnership(comment, user);

        commentRepository.delete(comment);
    }

    // 5. Retrieve total comment count

    @Transactional(readOnly = true)
    public Map<String, Long> getCommentCount(
            Long postId) {

        findPost(postId);

        long count =
            commentRepository.countByPostId(postId);

        return Map.of(
            "postId", postId,
            "totalComments", count
        );
    }

    // Find post

    private Post findPost(Long postId) {

        return postRepository.findById(postId)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Post not found"
                )
            );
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

    // Find comment belonging to the requested post

    private PostComment findComment(
            Long postId,
            Long commentId) {

        return commentRepository
            .findByIdAndPostId(
                commentId,
                postId
            )
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Comment not found"
                )
            );
    }

    // Validate comment ownership

    private void validateOwnership(
            PostComment comment,
            User user) {

        if (!comment.getUser().getId()
                .equals(user.getId())) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "You can only modify your own comments"
            );
        }
    }

    // Convert entity into response DTO

    private CommentResponse mapToResponse(
            PostComment comment,
            Long currentUserId) {

        User author = comment.getUser();

        return new CommentResponse(

            comment.getId(),

            comment.getPost().getId(),

            author.getId(),

            author.getFullName(),

            author.getUsername(),

            author.getProfileImageUrl(),

            comment.getContent(),

            comment.getCreatedAt(),

            comment.getUpdatedAt(),

            author.getId().equals(currentUserId)
        );
    }
}