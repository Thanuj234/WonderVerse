package com.wonderverse.controller;

import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.BookmarkResponse;
import com.wonderverse.dto.PostResponse;
import com.wonderverse.enums.WorldType;
import com.wonderverse.service.BookmarkService;

@RestController
@RequestMapping("/api/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(
            BookmarkService bookmarkService) {

        this.bookmarkService = bookmarkService;
    }

    // Save experience

    @PutMapping("/{postId}")
    public ResponseEntity<BookmarkResponse> savePost(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(

            bookmarkService.savePost(

                postId,

                authentication.getName()
            )
        );
    }

    // Remove saved experience

    @DeleteMapping("/{postId}")
    public ResponseEntity<BookmarkResponse> unsavePost(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(

            bookmarkService.unsavePost(

                postId,

                authentication.getName()
            )
        );
    }

    // Check bookmark status

    @GetMapping("/{postId}/status")
    public ResponseEntity<BookmarkResponse> getStatus(
            @PathVariable Long postId,
            Authentication authentication) {

        return ResponseEntity.ok(

            bookmarkService.getBookmarkStatus(

                postId,

                authentication.getName()
            )
        );
    }

    // Retrieve saved experiences

    @GetMapping
    public ResponseEntity<Page<PostResponse>> getSavedPosts(

            @RequestParam(required = false)
            WorldType world,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            Authentication authentication) {

        return ResponseEntity.ok(

            bookmarkService.getSavedPosts(

                authentication.getName(),

                world,

                page,

                size
            )
        );
    }

    // Retrieve total saved experiences

    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> getCount(
            Authentication authentication) {

        return ResponseEntity.ok(

            bookmarkService.getSavedCount(

                authentication.getName()
            )
        );
    }
}