package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.UserAdventure;
import com.wonderverse.enums.AdventureStatus;

public interface UserAdventureRepository
        extends JpaRepository<UserAdventure, Long> {

    Optional<UserAdventure> findByUserIdAndQuestId(
        Long userId,
        Long questId
    );

    Optional<UserAdventure> findByIdAndUserId(
        Long id,
        Long userId
    );

    List<UserAdventure>
        findByUserIdOrderByStartedAtDesc(
            Long userId
        );

    List<UserAdventure>
        findByUserIdAndStatusOrderByStartedAtDesc(
            Long userId,
            AdventureStatus status
        );

    long countByUserIdAndStatus(
        Long userId,
        AdventureStatus status
    );
}