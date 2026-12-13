package com.wonderverse.entity;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.Mood;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "adventure_quests")
@Getter
@Setter
@NoArgsConstructor
public class AdventureQuest {

    @Id
    @GeneratedValue(
        strategy = GenerationType.IDENTITY
    )
    private Long id;

    @Column(
        nullable = false,
        unique = true,
        length = 150
    )
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false, length = 2000)
    private String instructions;

    @Column(nullable = false, length = 50)
    private String category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Mood mood;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AdventurePreference environment;

    @Column(nullable = false)
    private int durationMinutes;

    @Column(nullable = false)
    private int xpReward;

    @Column(nullable = false, length = 500)
    private String safetyTip;

    @Column(nullable = false)
    private boolean active = true;
}