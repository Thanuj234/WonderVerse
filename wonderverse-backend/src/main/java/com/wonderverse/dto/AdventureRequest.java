package com.wonderverse.dto;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.Mood;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record AdventureRequest(

    @NotNull(message = "Please select your mood")
    Mood mood,

    @Min(10)
    @Max(120)
    Integer durationMinutes,

    AdventurePreference environment

) {
}