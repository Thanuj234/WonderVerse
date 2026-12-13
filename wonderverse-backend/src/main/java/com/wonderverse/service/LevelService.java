package com.wonderverse.service;

import org.springframework.stereotype.Service;

@Service
public class LevelService {

    private static final int XP_PER_LEVEL = 100;

    public int calculateLevel(int xp) {

        return Math.max(0, xp) / XP_PER_LEVEL + 1;
    }

    public String getExplorerTitle(int xp) {

        int level = calculateLevel(xp);

        return switch (level) {

            case 1 -> "New Explorer";

            case 2 -> "Rising Explorer";

            case 3 -> "Curious Explorer";

            case 4 -> "World Discoverer";

            case 5 -> "Pathfinder";

            case 6 -> "Experience Seeker";

            case 7 -> "Master Explorer";

            case 8 -> "Universe Voyager";

            case 9 -> "Cosmic Pioneer";

            default -> "WonderVerse Legend";
        };
    }

    public int getCurrentLevelXp(int xp) {

        return (calculateLevel(xp) - 1)
            * XP_PER_LEVEL;
    }

    public int getNextLevelXp(int xp) {

        return calculateLevel(xp)
            * XP_PER_LEVEL;
    }

    public int getXpToNextLevel(int xp) {

        return getNextLevelXp(xp)
            - Math.max(0, xp);
    }

    public int getLevelProgress(int xp) {

        return Math.max(0, xp) % XP_PER_LEVEL;
    }
}