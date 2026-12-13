package com.wonderverse.service;

import java.net.URI;
import java.util.HashSet;
import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.InterestResponse;
import com.wonderverse.dto.ProfileResponse;
import com.wonderverse.dto.UpdateProfileRequest;
import com.wonderverse.dto.UserSummaryResponse;
import com.wonderverse.entity.User;
import com.wonderverse.repository.UserRepository;

@Service
public class ProfileService {

    private final UserRepository userRepository;

    public ProfileService(
            UserRepository userRepository) {

        this.userRepository = userRepository;
    }

    // Get logged-in user's profile

    @Transactional(readOnly = true)
    public ProfileResponse getMyProfile(String email) {

        User user = findByEmail(email);

        return mapToProfile(user);
    }

    // View another user's profile

    @Transactional(readOnly = true)
    public ProfileResponse getProfileByUsername(
            String username) {

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    )
                );

        return mapToProfile(user);
    }

    // Update logged-in user's profile

    @Transactional
    public ProfileResponse updateProfile(
            String email,
            UpdateProfileRequest request) {

        User user = findByEmail(email);

        validateImageUrl(
            request.profileImageUrl()
        );

        user.setFullName(
            request.fullName().trim()
        );

        user.setBio(
            request.bio() == null
                ? ""
                : request.bio().trim()
        );

        user.setCountry(
            request.country().trim()
        );

        user.setProfileImageUrl(
            request.profileImageUrl() == null
                ? ""
                : request.profileImageUrl().trim()
        );

        User updatedUser =
                userRepository.save(user);

        return mapToProfile(updatedUser);
    }

    // Search users

    @Transactional(readOnly = true)
    public List<UserSummaryResponse> searchUsers(
            String keyword) {

        if (keyword == null ||
                keyword.trim().length() < 2) {

            return List.of();
        }

        String search = keyword.trim();

        return userRepository
            .findByUsernameContainingIgnoreCaseOrFullNameContainingIgnoreCase(
                search,
                search,
                PageRequest.of(0, 20)
            )
            .stream()
            .map(user -> new UserSummaryResponse(
                user.getId(),
                user.getFullName(),
                user.getUsername(),
                user.getCountry(),
                user.getProfileImageUrl()
            ))
            .toList();
    }

    // Find authenticated user

    private User findByEmail(String email) {

        return userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Validate profile picture URL

    private void validateImageUrl(String imageUrl) {

        if (imageUrl == null ||
                imageUrl.isBlank()) {

            return;
        }

        try {

            URI uri = URI.create(imageUrl.trim());

            if (!"https".equalsIgnoreCase(
                    uri.getScheme()) ||
                    uri.getHost() == null ||
                    uri.getUserInfo() != null) {

                throw new IllegalArgumentException();
            }

        } catch (IllegalArgumentException exception) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Profile image must use a valid HTTPS URL"
            );
        }
    }

    // Convert User entity into safe response DTO

    private ProfileResponse mapToProfile(User user) {

    List<InterestResponse> interests =
        user.getInterests()
            .stream()
            .map(interest ->
                new InterestResponse(
                    interest.getId(),
                    interest.getName()
                )
            )
            .toList();

    return new ProfileResponse(

        user.getId(),

        user.getFullName(),

        user.getUsername(),

        user.getBio(),

        user.getCountry(),

        user.getLanguage(),

        user.getProfileImageUrl(),

        user.getXp(),

        Math.max(0, user.getXp()) / 100 + 1,

        interests,

        new HashSet<>(
            user.getPreferredWorlds()
        )
    );
}
}
