package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CulturalProgress;

public interface CulturalProgressRepository
        extends JpaRepository<CulturalProgress, Long> {

    Optional<CulturalProgress>
        findByUserIdAndExperienceId(
            Long userId,
            Long experienceId
        );

    List<CulturalProgress>
        findByUserIdAndExperienceCountryId(
            Long userId,
            Long countryId
        );

    long countByUserIdAndExperienceCountryId(
        Long userId,
        Long countryId
    );
}