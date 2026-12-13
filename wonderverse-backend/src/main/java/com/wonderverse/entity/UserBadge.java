package com.wonderverse.entity;

import java.time.LocalDateTime;

import com.wonderverse.enums.BadgeType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
    name = "user_badges",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_user_badge",
            columnNames = {
                "user_id",
                "badge_type"
            }
        )
    }
)
@Getter
@Setter
@NoArgsConstructor
public class UserBadge {

    @Id
    @GeneratedValue(
        strategy = GenerationType.IDENTITY
    )
    private Long id;

    @ManyToOne(
        fetch = FetchType.LAZY,
        optional = false
    )
    @JoinColumn(
        name = "user_id",
        nullable = false
    )
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(
        name = "badge_type",
        nullable = false,
        length = 50
    )
    private BadgeType badgeType;

    @Column(
        nullable = false,
        updatable = false
    )
    private LocalDateTime unlockedAt;

    @PrePersist
    public void onCreate() {

        if (unlockedAt == null) {

            unlockedAt = LocalDateTime.now();
        }
    }
}