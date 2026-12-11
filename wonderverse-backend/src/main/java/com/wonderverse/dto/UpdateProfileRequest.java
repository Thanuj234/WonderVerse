package com.wonderverse.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100)
    String fullName,

    @Size(max = 250)
    String bio,

    @NotBlank(message = "Country is required")
    @Size(max = 100)
    String country,

    @Size(max = 1000)
    String profileImageUrl

) {
}