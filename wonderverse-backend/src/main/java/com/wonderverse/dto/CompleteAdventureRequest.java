package com.wonderverse.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CompleteAdventureRequest(

    @NotBlank(message = "Reflection is required")
    @Size(
        min = 10,
        max = 2000,
        message = "Reflection must contain 10 to 2000 characters"
    )
    String reflection,

    @Size(max = 1000)
    String imageUrl

) {
}