package com.wonderverse.controller;

import java.security.Principal;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.wonderverse.dto.AuthResponse;
import com.wonderverse.dto.LoginRequest;
import com.wonderverse.dto.RegisterRequest;
import com.wonderverse.dto.UserResponse;

import com.wonderverse.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final com.wonderverse.service.OtpService otp;

    public AuthController(AuthService authService, com.wonderverse.service.OtpService otp) {
        this.otp=otp;

        this.authService = authService;

    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(

            @Valid @RequestBody RegisterRequest request) {
        otp.verify(request.getEmail(), com.wonderverse.service.OtpService.Purpose.REGISTER, request.getOtp());

        return ResponseEntity

            .status(HttpStatus.CREATED)

            .body(authService.register(request));

    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(

            @Valid @RequestBody LoginRequest request) {

        return ResponseEntity.ok(

            authService.login(request)

        );

    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(

            Principal principal) {

        return ResponseEntity.ok(

            authService.getCurrentUser(principal.getName())

        );

    }
}