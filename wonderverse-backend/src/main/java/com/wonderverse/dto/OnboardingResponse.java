package com.wonderverse.dto;

import java.util.List;
import java.util.Set;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.WorldType;

public record OnboardingResponse(

    Long userId,

    String country,

    String language,

    String bio,

    List<InterestResponse> interests,

    Set<WorldType> preferredWorlds,

    AdventurePreference adventurePreference,

    Integer adventureMinutes,

    boolean onboardingCompleted

) {
}