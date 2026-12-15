package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.Creation;

public interface CreationRepository
        extends JpaRepository<Creation, Long> {

    Optional<Creation> findByIdAndUserId(
        Long id,
        Long userId
    );

    @EntityGraph(attributePaths = "user")
    List<Creation> findByUserIdOrderByCreatedAtDesc(
        Long userId
    );

    @EntityGraph(attributePaths = "user")
    List<Creation>
        findByPublishedTrueOrderByPublishedAtDescIdDesc(
            Pageable pageable
        );
}