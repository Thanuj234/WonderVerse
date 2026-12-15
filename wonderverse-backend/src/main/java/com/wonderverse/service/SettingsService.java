package com.wonderverse.service;

import java.nio.charset.StandardCharsets;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.ChangePasswordRequest;
import com.wonderverse.entity.User;
import com.wonderverse.repository.UserRepository;

@Service
public class SettingsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public SettingsService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void changePassword(
        String email,
        ChangePasswordRequest request
    ) {

        User user = userRepository
            .findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );

        if (!passwordEncoder.matches(
            request.currentPassword(),
            user.getPassword()
        )) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Current password is incorrect"
            );
        }

        if (request.currentPassword()
                .equals(request.newPassword())) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "New password must be different"
            );
        }

        if (request.newPassword()
                .getBytes(StandardCharsets.UTF_8)
                .length > 72) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Password exceeds the allowed length"
            );
        }

        user.setPassword(
            passwordEncoder.encode(
                request.newPassword()
            )
        );

        userRepository.save(user);
    }
}