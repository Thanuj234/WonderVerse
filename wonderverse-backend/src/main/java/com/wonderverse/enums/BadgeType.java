package com.wonderverse.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum BadgeType {

    FIRST_STEP(
        "First Step",
        "Complete your first adventure",
        "compass",
        "#4ADE80"
    ),

    RISING_STAR(
        "Rising Star",
        "Earn 100 total XP",
        "zap",
        "#FBBF24"
    ),

    MEMORY_MAKER(
        "Memory Maker",
        "Complete an adventure with a photo",
        "camera",
        "#F472B6"
    ),

    ADVENTURER(
        "Adventurer",
        "Complete 5 adventures",
        "flame",
        "#38BDF8"
    ),

    PATHFINDER(
        "Pathfinder",
        "Complete 10 adventures",
        "map",
        "#2DD4BF"
    ),

    XP_MASTER(
        "XP Master",
        "Earn 500 total XP",
        "award",
        "#A78BFA"
    ),

    STORY_KEEPER(
        "Story Keeper",
        "Write 5 reflections of at least 100 characters",
        "book-open",
        "#FB923C"
    ),

    LEGEND(
        "Legend",
        "Earn 1000 total XP",
        "trophy",
        "#FBBF24"
    );

    private final String title;

    private final String description;

    private final String icon;

    private final String color;
}