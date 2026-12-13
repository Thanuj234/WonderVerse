package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.CountryResponse;
import com.wonderverse.service.CountryService;

@RestController
@RequestMapping("/api/explore")
public class ExploreController {

    private final CountryService countryService;

    public ExploreController(
            CountryService countryService) {

        this.countryService = countryService;
    }

    @GetMapping("/countries")
    public ResponseEntity<List<CountryResponse>>
            getCountries(

                @RequestParam(required = false)
                String continent,

                @RequestParam(required = false)
                String keyword) {

        return ResponseEntity.ok(

            countryService.getCountries(
                continent,
                keyword
            )
        );
    }

    @GetMapping("/countries/{countryCode}")
    public ResponseEntity<CountryResponse>
            getCountryByCode(

                @PathVariable String countryCode) {

        return ResponseEntity.ok(

            countryService.getCountryByCode(
                countryCode
            )
        );
    }

    @GetMapping("/continents")
    public ResponseEntity<List<String>>
            getContinents() {

        return ResponseEntity.ok(

            countryService.getContinents()
        );
    }
}