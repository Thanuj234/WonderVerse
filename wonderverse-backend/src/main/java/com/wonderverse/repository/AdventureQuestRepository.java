package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.AdventureQuest;

public interface AdventureQuestRepository
        extends JpaRepository<AdventureQuest, Long> {

    boolean existsByTitle(String title);

    List<AdventureQuest> findByActiveTrue();

    List<AdventureQuest>
        findByActiveTrueAndDurationMinutesLessThanEqual(
            int durationMinutes
        );
}