package com.wonderverse.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import com.wonderverse.enums.JoyMood;

@Entity
@Table(name = "joy_activities")
@Getter
@Setter
@NoArgsConstructor
public class JoyActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 150)
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private JoyMood mood;

    @Column(nullable = false)
    private int durationMinutes;

    @Column(nullable = false)
    private int xpReward = 10;

    @Column(nullable = false)
    private boolean active = true;
}