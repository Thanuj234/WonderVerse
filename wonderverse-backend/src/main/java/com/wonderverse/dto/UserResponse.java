package com.wonderverse.dto;

import com.wonderverse.entity.User;
import com.wonderverse.enums.Role;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UserResponse {

    private Long id;

    private String fullName;

    private String username;

    private String email;

    private String bio;

    private String country;

    private String profileImageUrl;

    private Role role;

    private int xp;

    private boolean onboardingCompleted;

    public static UserResponse fromUser(User user) {

        return new UserResponse(

            user.getId(),
            user.getFullName(),
            user.getUsername(),
            user.getEmail(),
            user.getBio(),
            user.getCountry(),
            user.getProfileImageUrl(),
            user.getRole(),
            user.getXp(),
            user.isOnboardingCompleted()

        );
    }
}