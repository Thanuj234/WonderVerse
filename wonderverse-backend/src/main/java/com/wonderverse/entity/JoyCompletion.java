package com.wonderverse.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(
    name = "joy_completions",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_user_joy_activity",
            columnNames = {"user_id", "activity_id"}
        )
    }
)
@Getter
@Setter
@NoArgsConstructor
public class JoyCompletion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "activity_id", nullable = false)
    private JoyActivity activity;

    @Column(nullable = false)
    private int xpEarned;

    @Column(nullable = false, updatable = false)
    private LocalDateTime completedAt;

    @PrePersist
    public void onCreate() {

        completedAt = LocalDateTime.now();
    }
}