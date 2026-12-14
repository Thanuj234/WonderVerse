package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.JoyActivity;
import com.wonderverse.enums.JoyMood;

public interface JoyActivityRepository
        extends JpaRepository<JoyActivity, Long> {

    boolean existsByTitle(String title);

    List<JoyActivity>
        findByMoodAndActiveTrueOrderByIdAsc(
            JoyMood mood
        );

    List<JoyActivity>
        findByActiveTrueOrderByIdAsc();
}