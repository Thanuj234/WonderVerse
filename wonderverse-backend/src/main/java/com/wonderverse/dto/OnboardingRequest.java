package com.wonderverse.dto;

import java.util.Set;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.WorldType;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record OnboardingRequest(

    @NotBlank(message = "Country is required")
    @Size(max = 100)
    String country,

    @NotBlank(message = "Language is required")
    @Size(max = 50)
    String language,

    @Size(
        max = 250,
        message = "Bio cannot exceed 250 characters"
    )
    String bio,

    @NotEmpty(
        message = "Select at least one interest"
    )
    @Size(max = 20)
    Set<@NotNull @Positive Long> interestIds,

    @NotEmpty(
        message = "Select at least one world"
    )
    @Size(max = 6)
    Set<@NotNull WorldType> preferredWorlds,

    @NotNull(
        message = "Adventure preference is required"
    )
    AdventurePreference adventurePreference,

    @NotNull(
        message = "Adventure duration is required"
    )
    @Min(10)
    @Max(120)
    Integer adventureMinutes

) {
}