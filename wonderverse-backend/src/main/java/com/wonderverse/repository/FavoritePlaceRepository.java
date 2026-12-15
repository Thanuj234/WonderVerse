package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.FavoritePlace;

public interface FavoritePlaceRepository
        extends JpaRepository<FavoritePlace, Long> {

    List<FavoritePlace> findByUserIdOrderBySavedAtDesc(
        Long userId
    );

    boolean existsByUserIdAndDestinationId(
        Long userId,
        Long destinationId
    );

    long countByUserId(Long userId);

    void deleteByUserIdAndDestinationId(
        Long userId,
        Long destinationId
    );
}