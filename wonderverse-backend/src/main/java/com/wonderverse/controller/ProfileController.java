package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.ProfileResponse;
import com.wonderverse.dto.UpdateProfileRequest;
import com.wonderverse.dto.UserSummaryResponse;
import com.wonderverse.service.ProfileService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(
            ProfileService profileService) {

        this.profileService = profileService;
    }

    // View my profile

    @GetMapping("/me")
    public ResponseEntity<ProfileResponse>
            getMyProfile(
                Authentication authentication) {

        return ResponseEntity.ok(
            profileService.getMyProfile(
                authentication.getName()
            )
        );
    }

    // Update my profile

    @PutMapping("/me")
    public ResponseEntity<ProfileResponse>
            updateProfile(
                Authentication authentication,
                @Valid @RequestBody
                UpdateProfileRequest request) {

        return ResponseEntity.ok(
            profileService.updateProfile(
                authentication.getName(),
                request
            )
        );
    }

    // View another user's profile

    @GetMapping("/user/{username}")
    public ResponseEntity<ProfileResponse>
            getUserProfile(
                @PathVariable String username) {

        return ResponseEntity.ok(
            profileService.getProfileByUsername(
                username
            )
        );
    }

    // Search users

    @GetMapping("/search")
    public ResponseEntity<List<UserSummaryResponse>>
            searchUsers(
                @RequestParam String keyword) {

        return ResponseEntity.ok(
            profileService.searchUsers(keyword)
        );
    }
}