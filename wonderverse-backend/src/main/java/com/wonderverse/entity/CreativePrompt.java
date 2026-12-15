package com.wonderverse.entity;

import com.wonderverse.enums.CreativeCategory;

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
@Table(name = "creative_prompts")
@Getter
@Setter
@NoArgsConstructor
public class CreativePrompt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 150)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private CreativeCategory category;

    @Column(nullable = false, length = 2000)
    private String description;

    private int durationMinutes;

    private int xpReward;

    private boolean active = true;
}