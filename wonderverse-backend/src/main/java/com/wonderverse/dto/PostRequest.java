package com.wonderverse.dto;

import com.wonderverse.enums.WorldType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PostRequest(

    @NotBlank(message = "Post content is required")
    @Size(max = 2000,
          message = "Maximum 2000 characters allowed")
    String content,

    @Size(max = 1000)
    String imageUrl,

    @NotNull(message = "Select an experience world")
    WorldType world

) {
}