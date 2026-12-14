package com.wonderverse.dto;

import jakarta.validation.constraints.Size;

public record JournalRequest(

    @Size(
        max = 2000,
        message = "Reflection cannot exceed 2000 characters"
    )
    String reflection

) {
}