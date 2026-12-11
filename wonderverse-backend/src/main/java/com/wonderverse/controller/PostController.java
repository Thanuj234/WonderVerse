package com.wonderverse.controller;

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

import com.wonderverse.dto.PostRequest;
import com.wonderverse.dto.PostResponse;
import com.wonderverse.enums.WorldType;
import com.wonderverse.service.PostService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {

        this.postService = postService;
    }

    // Create post

    @PostMapping
    public ResponseEntity<PostResponse> createPost(
            Authentication authentication,
            @Valid @RequestBody PostRequest request) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(postService.createPost(
                authentication.getName(),
                request
            ));
    }

    // Retrieve social feed

    @GetMapping
    public ResponseEntity<Page<PostResponse>> getFeed(
            Authentication authentication,

            @RequestParam(required = false)
            WorldType world,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size) {

        return ResponseEntity.ok(
            postService.getFeed(
                authentication.getName(),
                world,
                page,
                size
            )
        );
    }

    // Retrieve individual post

    @GetMapping("/{postId}")
    public ResponseEntity<PostResponse> getPost(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(
            postService.getPost(
                postId,
                authentication.getName()
            )
        );
    }

    // Retrieve posts by username

    @GetMapping("/user/{username}")
    public ResponseEntity<Page<PostResponse>> getUserPosts(
            @PathVariable String username,
            Authentication authentication,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size) {

        return ResponseEntity.ok(
            postService.getUserPosts(
                username,
                authentication.getName(),
                page,
                size
            )
        );
    }

    // Update post

    @PutMapping("/{postId}")
    public ResponseEntity<PostResponse> updatePost(
            @PathVariable Long postId,
            Authentication authentication,
            @Valid @RequestBody PostRequest request) {

        return ResponseEntity.ok(
            postService.updatePost(
                postId,
                authentication.getName(),
                request
            )
        );
    }

    // Delete post

    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> deletePost(
            @PathVariable Long postId,
            Authentication authentication) {

        postService.deletePost(
            postId,
            authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }
}