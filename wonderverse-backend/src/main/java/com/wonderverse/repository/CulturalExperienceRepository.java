package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CulturalExperience;
import com.wonderverse.enums.CulturalExperienceType;

public interface CulturalExperienceRepository
        extends JpaRepository<CulturalExperience, Long> {

    List<CulturalExperience>
        findByCountryCountryCodeIgnoreCaseOrderByIdAsc(
            String countryCode
        );

    boolean existsByCountryIdAndType(
        Long countryId,
        CulturalExperienceType type
    );
}