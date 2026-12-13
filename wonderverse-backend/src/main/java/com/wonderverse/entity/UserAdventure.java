package com.wonderverse.entity;

import java.time.LocalDateTime;

import com.wonderverse.enums.AdventureStatus;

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
    name = "user_adventures",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_user_adventure",
            columnNames = {"user_id", "quest_id"}
        )
    }
)
@Getter
@Setter
@NoArgsConstructor
public class UserAdventure {

    @Id
    @GeneratedValue(
        strategy = GenerationType.IDENTITY
    )
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "quest_id", nullable = false)
    private AdventureQuest quest;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AdventureStatus status =
        AdventureStatus.IN_PROGRESS;

    @Column(length = 2000)
    private String reflection;

    @Column(length = 1000)
    private String imageUrl;

    @Column(nullable = false)
    private int rewardXp;

    @Column(nullable = false)
    private int xpEarned = 0;

    @Column(nullable = false)
    private LocalDateTime startedAt;

    private LocalDateTime completedAt;

    private LocalDateTime cancelledAt;

    @PrePersist
    public void onCreate() {

        if (startedAt == null) {

            startedAt = LocalDateTime.now();
        }
    }
}