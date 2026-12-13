package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.CompleteAdventureRequest;
import com.wonderverse.dto.UserAdventureResponse;
import com.wonderverse.enums.AdventureStatus;
import com.wonderverse.service.UserAdventureService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/user-adventures")
public class UserAdventureController {

    private final UserAdventureService service;

    public UserAdventureController(
            UserAdventureService service) {

        this.service = service;
    }

    // Start adventure

    @PostMapping("/start/{questId}")
    public ResponseEntity<UserAdventureResponse>
            startAdventure(

            @PathVariable Long questId,

            Authentication authentication) {

        return ResponseEntity.ok(

            service.startAdventure(
                authentication.getName(),
                questId
            )
        );
    }

    // Retrieve personal adventures

    @GetMapping("/me")
    public ResponseEntity<List<UserAdventureResponse>>
            getMyAdventures(

            @RequestParam(required = false)
            AdventureStatus status,

            Authentication authentication) {

        return ResponseEntity.ok(

            service.getMyAdventures(
                authentication.getName(),
                status
            )
        );
    }

    // Retrieve one personal adventure

    @GetMapping("/{adventureId}")
    public ResponseEntity<UserAdventureResponse>
            getMyAdventure(

            @PathVariable Long adventureId,

            Authentication authentication) {

        return ResponseEntity.ok(

            service.getMyAdventure(
                authentication.getName(),
                adventureId
            )
        );
    }

    // Complete adventure

    @PutMapping("/{adventureId}/complete")
    public ResponseEntity<UserAdventureResponse>
            completeAdventure(

            @PathVariable Long adventureId,

            @Valid @RequestBody
            CompleteAdventureRequest request,

            Authentication authentication) {

        return ResponseEntity.ok(

            service.completeAdventure(
                authentication.getName(),
                adventureId,
                request
            )
        );
    }

    // Cancel adventure

    @PutMapping("/{adventureId}/cancel")
    public ResponseEntity<UserAdventureResponse>
            cancelAdventure(

            @PathVariable Long adventureId,

            Authentication authentication) {

        return ResponseEntity.ok(

            service.cancelAdventure(
                authentication.getName(),
                adventureId
            )
        );
    }
}