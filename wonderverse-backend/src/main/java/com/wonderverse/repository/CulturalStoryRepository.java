package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CulturalStory;

public interface CulturalStoryRepository
        extends JpaRepository<CulturalStory, Long> {

    List<CulturalStory> findAllByOrderByTitleAsc();

    boolean existsByCountryIdAndTitle(
        Long countryId,
        String title
    );
}