package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.UserBadge;
import com.wonderverse.enums.BadgeType;

public interface UserBadgeRepository
        extends JpaRepository<UserBadge, Long> {

    List<UserBadge>
        findByUserIdOrderByUnlockedAtDesc(
            Long userId
        );

    boolean existsByUserIdAndBadgeType(
        Long userId,
        BadgeType badgeType
    );

    long countByUserId(Long userId);
}