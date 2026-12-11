package com.wonderverse.dto;

import java.util.List;
import java.util.Set;

import com.wonderverse.enums.WorldType;

public record ProfileResponse(

    Long id,

    String fullName,

    String username,

    String bio,

    String country,

    String language,

    String profileImageUrl,

    long xp,

    int level,

    List<InterestResponse> interests,

    Set<WorldType> preferredWorlds

) {
}