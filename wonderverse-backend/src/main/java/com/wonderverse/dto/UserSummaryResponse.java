package com.wonderverse.dto;

public record UserSummaryResponse(

    Long id,

    String fullName,

    String username,

    String country,

    String profileImageUrl

) {
}