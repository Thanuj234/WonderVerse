package com.wonderverse.entity;

import java.time.LocalDateTime;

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
    name = "creative_completions",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_creative_user_prompt",
        columnNames = {"user_id", "prompt_id"}
    )
)
@Getter
@Setter
@NoArgsConstructor
public class CreativeCompletion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "prompt_id", nullable = false)
    private CreativePrompt prompt;

    @Column(nullable = false, length = 2000)
    private String reflection;

    private int xpEarned;

    @Column(nullable = false, updatable = false)
    private LocalDateTime completedAt;

    @PrePersist
    public void onCreate() {
        completedAt = LocalDateTime.now();
    }
}