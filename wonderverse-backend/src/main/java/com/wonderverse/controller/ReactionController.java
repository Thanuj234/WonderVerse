package com.wonderverse.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.ReactionResponse;
import com.wonderverse.enums.ReactionType;
import com.wonderverse.service.ReactionService;

@RestController
@RequestMapping("/api/posts/{postId}/reactions")
public class ReactionController {

    private final ReactionService reactionService;

    public ReactionController(
            ReactionService reactionService) {

        this.reactionService = reactionService;
    }

    // Retrieve all reaction counts

    @GetMapping
    public ResponseEntity<ReactionResponse> getReactions(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(
            reactionService.getReactions(
                postId,
                authentication.getName()
            )
        );
    }

    // Add or change a reaction

    @PutMapping
    public ResponseEntity<ReactionResponse> addReaction(
            @PathVariable Long postId,
            @RequestParam ReactionType type,
            Authentication authentication) {

        return ResponseEntity.ok(
            reactionService.addReaction(
                postId,
                authentication.getName(),
                type
            )
        );
    }

    // Remove current user's reaction

    @DeleteMapping
    public ResponseEntity<ReactionResponse> removeReaction(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(
            reactionService.removeReaction(
                postId,
                authentication.getName()
            )
        );
    }
}