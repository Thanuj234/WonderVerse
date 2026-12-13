package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.AdventureRequest;
import com.wonderverse.dto.AdventureResponse;
import com.wonderverse.service.AdventureService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/adventures")
public class AdventureController {

    private final AdventureService adventureService;

    public AdventureController(
            AdventureService adventureService) {

        this.adventureService = adventureService;
    }

    // Retrieve all adventures

    @GetMapping
    public ResponseEntity<List<AdventureResponse>>
            getAllQuests() {

        return ResponseEntity.ok(
            adventureService.getAllQuests()
        );
    }

    // Retrieve a single adventure

    @GetMapping("/{questId}")
    public ResponseEntity<AdventureResponse> getQuest(
            @PathVariable Long questId) {

        return ResponseEntity.ok(
            adventureService.getQuest(questId)
        );
    }

    // Generate personalized recommendations

    @PostMapping("/recommend")
    public ResponseEntity<List<AdventureResponse>>
            recommendQuests(

            @Valid @RequestBody
            AdventureRequest request,

            Authentication authentication) {

        return ResponseEntity.ok(

            adventureService.recommendQuests(
                authentication.getName(),
                request
            )
        );
    }
}