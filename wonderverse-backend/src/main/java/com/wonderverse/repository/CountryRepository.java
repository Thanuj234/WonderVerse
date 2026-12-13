package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.Country;

public interface CountryRepository
        extends JpaRepository<Country, Long> {

    List<Country> findAllByOrderByNameAsc();

    Optional<Country> findByCountryCodeIgnoreCase(
        String countryCode
    );

    boolean existsByCountryCode(
        String countryCode
    );

    List<Country> findByContinentIgnoreCaseOrderByNameAsc(
        String continent
    );

    List<Country> findByNameContainingIgnoreCaseOrderByNameAsc(
        String keyword
    );

    List<Country>
        findByContinentIgnoreCaseAndNameContainingIgnoreCaseOrderByNameAsc(
            String continent,
            String keyword
        );
}