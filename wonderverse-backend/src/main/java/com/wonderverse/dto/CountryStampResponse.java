package com.wonderverse.dto;

import java.time.LocalDateTime;

public record CountryStampResponse(

    String countryCode,

    String countryName,

    int completedExperiences,

    int totalExperiences,

    boolean eligible,

    boolean collected,

    int xpReward,

    LocalDateTime collectedAt

) {
}