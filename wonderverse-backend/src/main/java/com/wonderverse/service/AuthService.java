package com.wonderverse.service;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

import org.springframework.http.HttpStatus;

import org.springframework.security.authentication
    .AuthenticationManager;

import org.springframework.security.authentication
    .UsernamePasswordAuthenticationToken;

import org.springframework.security.core.Authentication;

import org.springframework.security.core.userdetails
    .UserDetails;

import org.springframework.security.crypto.password
    .PasswordEncoder;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.AuthResponse;
import com.wonderverse.dto.LoginRequest;
import com.wonderverse.dto.RegisterRequest;
import com.wonderverse.dto.UserResponse;

import com.wonderverse.entity.User;
import com.wonderverse.enums.Role;
import com.wonderverse.repository.UserRepository;
import com.wonderverse.security.JWTService;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JWTService jwtService;

    public AuthService(

            UserRepository userRepository,

            PasswordEncoder passwordEncoder,

            AuthenticationManager authenticationManager,

            JWTService jwtService) {

        this.userRepository = userRepository;

        this.passwordEncoder = passwordEncoder;

        this.authenticationManager = authenticationManager;

        this.jwtService = jwtService;

    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.getEmail()
            .trim().toLowerCase(Locale.ROOT);

        String username = request.getUsername()
            .trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {

            throw new ResponseStatusException(

                HttpStatus.CONFLICT,

                "Email is already registered"

            );
        }

        if (userRepository.existsByUsername(username)) {

            throw new ResponseStatusException(

                HttpStatus.CONFLICT,

                "Username is already taken"

            );
        }

        if (request.getPassword()
                .getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(

                HttpStatus.BAD_REQUEST,

                "Password exceeds the supported byte length"

            );
        }

        User user = new User();

        user.setFullName(request.getFullName().trim());

        user.setUsername(username);

        user.setEmail(email);

        user.setPassword(

            passwordEncoder.encode(request.getPassword())

        );

        user.setRole(Role.USER);

        user.setXp(0);

        user.setOnboardingCompleted(false);

        User savedUser = userRepository.save(user);

        UserDetails userDetails =
            org.springframework.security.core.userdetails.User

                .withUsername(savedUser.getEmail())

                .password(savedUser.getPassword())

                .roles(savedUser.getRole().name())

                .build();

        String token =
            jwtService.generateToken(userDetails);

        return new AuthResponse(

            "Welcome to WonderVerse!",

            token,

            UserResponse.fromUser(savedUser)

        );

    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail()
            .trim().toLowerCase(Locale.ROOT);

        if (request.getPassword()
                .getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );
        }

        Authentication authentication =
            authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                    email,

                    request.getPassword()

                )

            );

        UserDetails userDetails =
            (UserDetails) authentication.getPrincipal();

        User user = userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(

                    HttpStatus.UNAUTHORIZED,

                    "Invalid email or password"

                )
            );

        String token =
            jwtService.generateToken(userDetails);

        return new AuthResponse(

            "Login successful",

            token,

            UserResponse.fromUser(user)

        );

    }

    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(String email) {

        User user = userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(

                    HttpStatus.NOT_FOUND,

                    "User not found"

                )
            );

        return UserResponse.fromUser(user);

    }
}