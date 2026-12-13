package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.CountryStampResponse;
import com.wonderverse.service.CountryStampService;

@RestController
@RequestMapping("/api/explore/passport")
public class CountryStampController {

    private final CountryStampService stampService;

    public CountryStampController(
        CountryStampService stampService
    ) {
        this.stampService = stampService;
    }

    // Get complete cultural passport

    @GetMapping
    public ResponseEntity<List<CountryStampResponse>>
            getPassport(Authentication authentication) {

        return ResponseEntity.ok(

            stampService.getPassport(
                authentication.getName()
            )
        );
    }

    // Get individual stamp status

    @GetMapping("/{countryCode}")
    public ResponseEntity<CountryStampResponse>
            getStampStatus(

                @PathVariable String countryCode,

                Authentication authentication

            ) {

        return ResponseEntity.ok(

            stampService.getStampStatus(
                countryCode,
                authentication.getName()
            )
        );
    }

    // Collect stamp

    @PostMapping("/{countryCode}/collect")
    public ResponseEntity<CountryStampResponse>
            collectStamp(

                @PathVariable String countryCode,

                Authentication authentication

            ) {

        return ResponseEntity.ok(

            stampService.collectStamp(
                countryCode,
                authentication.getName()
            )
        );
    }
}