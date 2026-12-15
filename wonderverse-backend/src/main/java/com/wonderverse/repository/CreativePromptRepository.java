package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CreativePrompt;

public interface CreativePromptRepository
        extends JpaRepository<CreativePrompt, Long> {

    boolean existsByTitle(String title);

    List<CreativePrompt> findByActiveTrueOrderByIdAsc();
}