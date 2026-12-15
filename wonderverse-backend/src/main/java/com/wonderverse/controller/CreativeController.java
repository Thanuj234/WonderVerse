package com.wonderverse.controller;

import java.util.List;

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

import com.wonderverse.dto.CreativeDto;
import com.wonderverse.enums.CreativeCategory;
import com.wonderverse.service.CreativeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/creative")
public class CreativeController {

    private final CreativeService creativeService;

    public CreativeController(
        CreativeService creativeService
    ) {
        this.creativeService = creativeService;
    }

    // CREATIVE PROMPTS

    @GetMapping("/prompts")
    public List<CreativeDto.Prompt> getPrompts(

        @RequestParam(required = false)
        CreativeCategory category,

        Authentication authentication
    ) {

        return creativeService.getPrompts(
            authentication.getName(),
            category
        );
    }

    // COMPLETE CHALLENGE

    @PostMapping("/prompts/{id}/complete")
    public CreativeDto.CompletionResult complete(

        @PathVariable Long id,

        @Valid @RequestBody
        CreativeDto.CompletionRequest request,

        Authentication authentication
    ) {

        return creativeService.completeChallenge(
            authentication.getName(),
            id,
            request
        );
    }

    // CHALLENGE HISTORY

    @GetMapping("/history")
    public List<CreativeDto.Completion> getHistory(
        Authentication authentication
    ) {

        return creativeService.getHistory(
            authentication.getName()
        );
    }

    // CREATE PERSONAL CREATION

    @PostMapping("/creations")
    public CreativeDto.CreationResponse create(

        @Valid @RequestBody
        CreativeDto.CreationRequest request,

        Authentication authentication
    ) {

        return creativeService.createCreation(
            authentication.getName(),
            request
        );
    }

    // MY CREATIONS

    @GetMapping("/creations/me")
    public List<CreativeDto.CreationResponse> myCreations(
        Authentication authentication
    ) {

        return creativeService.getMyCreations(
            authentication.getName()
        );
    }

    // UPDATE CREATION

    @PutMapping("/creations/{id}")
    public CreativeDto.CreationResponse update(

        @PathVariable Long id,

        @Valid @RequestBody
        CreativeDto.CreationRequest request,

        Authentication authentication
    ) {

        return creativeService.updateCreation(
            authentication.getName(),
            id,
            request
        );
    }

    // DELETE CREATION

    @DeleteMapping("/creations/{id}")
    public ResponseEntity<Void> delete(

        @PathVariable Long id,

        Authentication authentication
    ) {

        creativeService.deleteCreation(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }

    // PUBLISH CREATION

    @PutMapping("/creations/{id}/publish")
    public CreativeDto.CreationResponse publish(

        @PathVariable Long id,

        Authentication authentication
    ) {

        return creativeService.publishCreation(
            authentication.getName(),
            id
        );
    }

    // UNPUBLISH CREATION

    @PutMapping("/creations/{id}/unpublish")
    public CreativeDto.CreationResponse unpublish(

        @PathVariable Long id,

        Authentication authentication
    ) {

        return creativeService.unpublishCreation(
            authentication.getName(),
            id
        );
    }

    // CREATIVE GALLERY

    @GetMapping("/gallery")
    public List<CreativeDto.CreationResponse> gallery(

        @RequestParam(defaultValue = "0")
        int page,

        Authentication authentication
    ) {

        return creativeService.getGallery(
            authentication.getName(),
            page
        );
    }

    // SHARE TO SOCIAL FEED

    @PostMapping("/creations/{id}/share")
    public ResponseEntity<Void> share(

        @PathVariable Long id,

        Authentication authentication
    ) {

        creativeService.shareToFeed(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }

    // GET PRIVATE JOURNAL

    @GetMapping("/journal")
    public List<CreativeDto.JournalResponse> journal(
        Authentication authentication
    ) {

        return creativeService.getJournal(
            authentication.getName()
        );
    }

    // CREATE JOURNAL ENTRY

    @PostMapping("/journal")
    public CreativeDto.JournalResponse createJournal(

        @Valid @RequestBody
        CreativeDto.JournalRequest request,

        Authentication authentication
    ) {

        return creativeService.createJournal(
            authentication.getName(),
            request
        );
    }

    // UPDATE JOURNAL ENTRY

    @PutMapping("/journal/{id}")
    public CreativeDto.JournalResponse updateJournal(

        @PathVariable Long id,

        @Valid @RequestBody
        CreativeDto.JournalRequest request,

        Authentication authentication
    ) {

        return creativeService.updateJournal(
            authentication.getName(),
            id,
            request
        );
    }

    // DELETE JOURNAL ENTRY

    @DeleteMapping("/journal/{id}")
    public ResponseEntity<Void> deleteJournal(

        @PathVariable Long id,

        Authentication authentication
    ) {

        creativeService.deleteJournal(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }
}