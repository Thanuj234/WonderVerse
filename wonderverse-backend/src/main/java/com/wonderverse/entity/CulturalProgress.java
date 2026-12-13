package com.wonderverse.entity;

import java.time.LocalDateTime;

import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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
    name = "cultural_progress",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_user_cultural_experience",
            columnNames = {
                "user_id",
                "experience_id"
            }
        )
    }
)
@Getter
@Setter
@NoArgsConstructor
public class CulturalProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "experience_id", nullable = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    private CulturalExperience experience;

    @Column(length = 1000)
    private String reflection;

    @Column(nullable = false, updatable = false)
    private LocalDateTime completedAt;

    @PrePersist
    public void onCreate() {

        completedAt = LocalDateTime.now();
    }
}