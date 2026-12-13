package com.wonderverse.controller;

import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.CommentRequest;
import com.wonderverse.dto.CommentResponse;
import com.wonderverse.service.CommentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/posts/{postId}/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(
            CommentService commentService) {

        this.commentService = commentService;
    }

    // Create comment

    @PostMapping
    public ResponseEntity<CommentResponse> createComment(
            @PathVariable Long postId,
            @Valid @RequestBody CommentRequest request,
            Authentication authentication) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(
                commentService.createComment(
                    postId,
                    authentication.getName(),
                    request
                )
            );
    }

    // Get all comments with pagination

    @GetMapping
    public ResponseEntity<Page<CommentResponse>> getComments(
            @PathVariable Long postId,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            Authentication authentication) {

        return ResponseEntity.ok(
            commentService.getComments(
                postId,
                authentication.getName(),
                page,
                size
            )
        );
    }

    // Get total comment count

    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> getCount(
            @PathVariable Long postId) {

        return ResponseEntity.ok(
            commentService.getCommentCount(postId)
        );
    }

    // Update comment

    @PutMapping("/{commentId}")
    public ResponseEntity<CommentResponse> updateComment(
            @PathVariable Long postId,
            @PathVariable Long commentId,
            @Valid @RequestBody CommentRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
            commentService.updateComment(
                postId,
                commentId,
                authentication.getName(),
                request
            )
        );
    }

    // Delete comment

    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(
            @PathVariable Long postId,
            @PathVariable Long commentId,
            Authentication authentication) {

        commentService.deleteComment(
            postId,
            commentId,
            authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}