package com.wonderverse.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.ChangePasswordRequest;
import com.wonderverse.service.SettingsService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final SettingsService settingsService;

    public SettingsController(
        SettingsService settingsService
    ) {
        this.settingsService = settingsService;
    }

    @PutMapping("/password")
    public Map<String, String> changePassword(

        @Valid @RequestBody
        ChangePasswordRequest request,

        Authentication authentication
    ) {

        settingsService.changePassword(
            authentication.getName(),
            request
        );

        return Map.of(
            "message",
            "Password changed successfully"
        );
    }
}