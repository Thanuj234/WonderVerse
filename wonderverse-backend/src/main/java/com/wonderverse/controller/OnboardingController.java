package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.InterestResponse;
import com.wonderverse.dto.OnboardingRequest;
import com.wonderverse.dto.OnboardingResponse;
import com.wonderverse.service.OnboardingService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/onboarding")
public class OnboardingController {

    private final OnboardingService onboardingService;

    public OnboardingController(
            OnboardingService onboardingService) {

        this.onboardingService = onboardingService;
    }

    @GetMapping("/interests")
    public ResponseEntity<List<InterestResponse>>
            getAllInterests() {

        return ResponseEntity.ok(
            onboardingService.getAllInterests()
        );
    }

    @GetMapping("/me")
    public ResponseEntity<OnboardingResponse>
            getPreferences(
                Authentication authentication) {

        return ResponseEntity.ok(
            onboardingService.getPreferences(
                authentication.getName()
            )
        );
    }

    @PutMapping("/complete")
    public ResponseEntity<OnboardingResponse>
            completeOnboarding(
                Authentication authentication,
                @Valid @RequestBody
                OnboardingRequest request) {

        return ResponseEntity.ok(
            onboardingService.completeOnboarding(
                authentication.getName(),
                request
            )
        );
    }
}