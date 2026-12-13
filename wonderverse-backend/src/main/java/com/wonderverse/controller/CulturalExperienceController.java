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

import com.wonderverse.dto.CulturalExperienceResponse;
import com.wonderverse.service.CulturalExperienceService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/explore")
public class CulturalExperienceController {

    private final CulturalExperienceService
        experienceService;

    public CulturalExperienceController(

        CulturalExperienceService experienceService

    ) {

        this.experienceService = experienceService;
    }

    public record CompletionRequest(

        @Size(
            max = 1000,
            message = "Reflection cannot exceed 1000 characters"
        )
        String reflection

    ) {
    }

    @GetMapping("/countries/{countryCode}/experiences")
    public ResponseEntity<List<CulturalExperienceResponse>>
            getExperiences(

                @PathVariable String countryCode,

                Authentication authentication

            ) {

        return ResponseEntity.ok(

            experienceService.getExperiences(

                countryCode,

                authentication.getName()
            )
        );
    }

    @PostMapping("/experiences/{experienceId}/complete")
    public ResponseEntity<CulturalExperienceResponse>
            completeExperience(

                @PathVariable Long experienceId,

                @Valid @RequestBody
                CompletionRequest request,

                Authentication authentication

            ) {

        return ResponseEntity.ok(

            experienceService.completeExperience(

                experienceId,

                authentication.getName(),

                request.reflection()
            )
        );
    }
}