package com.wonderverse.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.CountryResponse;
import com.wonderverse.entity.Country;
import com.wonderverse.repository.CountryRepository;

@Service
@Transactional(readOnly = true)
public class CountryService {

    private final CountryRepository countryRepository;

    public CountryService(
            CountryRepository countryRepository) {

        this.countryRepository = countryRepository;
    }

    // Get all countries, search and filter

    public List<CountryResponse> getCountries(
            String continent,
            String keyword) {

        boolean hasContinent =
            continent != null
            && !continent.isBlank()
            && !continent.equalsIgnoreCase("ALL");

        boolean hasKeyword =
            keyword != null
            && !keyword.isBlank();

        List<Country> countries;

        if (hasContinent && hasKeyword) {

            countries = countryRepository
                .findByContinentIgnoreCaseAndNameContainingIgnoreCaseOrderByNameAsc(
                    continent.trim(),
                    keyword.trim()
                );

        } else if (hasContinent) {

            countries = countryRepository
                .findByContinentIgnoreCaseOrderByNameAsc(
                    continent.trim()
                );

        } else if (hasKeyword) {

            countries = countryRepository
                .findByNameContainingIgnoreCaseOrderByNameAsc(
                    keyword.trim()
                );

        } else {

            countries = countryRepository
                .findAllByOrderByNameAsc();
        }

        return countries.stream()

            .map(CountryResponse::fromCountry)

            .toList();
    }

    // Get individual country details

    public CountryResponse getCountryByCode(
            String countryCode) {

        Country country = countryRepository

            .findByCountryCodeIgnoreCase(
                countryCode.trim()
            )

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Country not found"
                )
            );

        return CountryResponse.fromCountry(country);
    }

    // Get available continents

    public List<String> getContinents() {

        return countryRepository
            .findAllByOrderByNameAsc()

            .stream()

            .map(Country::getContinent)

            .distinct()

            .sorted()

            .toList();
    }
}