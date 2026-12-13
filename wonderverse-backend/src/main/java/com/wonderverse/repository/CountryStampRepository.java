package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CountryStamp;

public interface CountryStampRepository
        extends JpaRepository<CountryStamp, Long> {

    Optional<CountryStamp> findByUserIdAndCountryId(
        Long userId,
        Long countryId
    );

    @EntityGraph(attributePaths = {"country"})
    List<CountryStamp> findByUserIdOrderByCollectedAtDesc(
        Long userId
    );

    long countByUserId(Long userId);
}