package com.wonderverse.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.JournalRequest;
import com.wonderverse.dto.JournalResponse;
import com.wonderverse.service.CuriosityJournalService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/curiosity/journal")
public class CuriosityJournalController {

    private final CuriosityJournalService journalService;

    public CuriosityJournalController(
        CuriosityJournalService journalService
    ) {

        this.journalService = journalService;
    }

    // Save discovery

    @PostMapping("/topics/{topicId}")
    public ResponseEntity<JournalResponse> saveDiscovery(

        @PathVariable Long topicId,

        @Valid @RequestBody JournalRequest request,

        Authentication authentication
    ) {

        return ResponseEntity.ok(

            journalService.saveDiscovery(
                authentication.getName(),
                topicId,
                request
            )
        );
    }

    // Get personal journal

    @GetMapping("/me")
    public ResponseEntity<List<JournalResponse>>
            getMyJournal(
                Authentication authentication
            ) {

        return ResponseEntity.ok(

            journalService.getMyJournal(
                authentication.getName()
            )
        );
    }

    // Get individual entry

    @GetMapping("/{entryId}")
    public ResponseEntity<JournalResponse> getEntry(

        @PathVariable Long entryId,

        Authentication authentication
    ) {

        return ResponseEntity.ok(

            journalService.getEntry(
                authentication.getName(),
                entryId
            )
        );
    }

    // Update reflection

    @PutMapping("/{entryId}")
    public ResponseEntity<JournalResponse> updateEntry(

        @PathVariable Long entryId,

        @Valid @RequestBody JournalRequest request,

        Authentication authentication
    ) {

        return ResponseEntity.ok(

            journalService.updateEntry(
                authentication.getName(),
                entryId,
                request
            )
        );
    }

    // Delete entry

    @DeleteMapping("/{entryId}")
    public ResponseEntity<Void> deleteEntry(

        @PathVariable Long entryId,

        Authentication authentication
    ) {

        journalService.deleteEntry(
            authentication.getName(),
            entryId
        );

        return ResponseEntity.noContent().build();
    }

    // Check saved status

    @GetMapping("/topics/{topicId}/status")
    public ResponseEntity<Map<String, Boolean>>
            getSavedStatus(

                @PathVariable Long topicId,

                Authentication authentication
            ) {

        boolean saved = journalService.isTopicSaved(
            authentication.getName(),
            topicId
        );

        return ResponseEntity.ok(
            Map.of("saved", saved)
        );
    }
}