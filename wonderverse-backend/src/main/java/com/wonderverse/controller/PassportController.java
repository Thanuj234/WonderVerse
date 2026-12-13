package com.wonderverse.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.PassportResponse;
import com.wonderverse.service.PassportService;

@RestController
@RequestMapping("/api/passport")
public class PassportController {

    private final PassportService passportService;

    public PassportController(
            PassportService passportService) {

        this.passportService = passportService;
    }

    @PostMapping("/me")
    public ResponseEntity<PassportResponse>
            getMyPassport(
                Authentication authentication) {

        return ResponseEntity.ok(

            passportService.getMyPassport(
                authentication.getName()
            )
        );
    }
}