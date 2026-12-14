package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.JoyActivity;
import com.wonderverse.enums.JoyMood;
import com.wonderverse.repository.JoyActivityRepository;

@Component
public class JoyDataInitializer
        implements CommandLineRunner {

    private final JoyActivityRepository repository;

    public JoyDataInitializer(
        JoyActivityRepository repository
    ) {

        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        // HAPPY

        add(
            "Capture a Happy Moment",
            "Write down one thing that made you smile today.",
            JoyMood.HAPPY,
            5
        );

        add(
            "Spread Kindness",
            "Send a thoughtful message to someone you appreciate.",
            JoyMood.HAPPY,
            5
        );

        add(
            "Celebrate a Small Win",
            "Think about something you accomplished recently and celebrate it.",
            JoyMood.HAPPY,
            3
        );

        // SAD

        add(
            "Comfort Playlist",
            "Listen to a favourite song that you find comforting.",
            JoyMood.SAD,
            5
        );

        add(
            "A Kind Note",
            "Write a gentle and encouraging message to yourself.",
            JoyMood.SAD,
            5
        );

        add(
            "Connect With Someone",
            "If you feel comfortable, talk to a trusted friend or family member.",
            JoyMood.SAD,
            10
        );

        // STRESSED

        add(
            "Quiet Moment",
            "Take a comfortable break away from your screen.",
            JoyMood.STRESSED,
            3
        );

        add(
            "Gentle Stretch",
            "Relax your shoulders and gently stretch within your comfort level.",
            JoyMood.STRESSED,
            5
        );

        add(
            "Organize Your Thoughts",
            "Write down your tasks and choose one manageable next step.",
            JoyMood.STRESSED,
            5
        );

        // BORED

        add(
            "Creative Doodle",
            "Draw something imaginative using a pen and paper.",
            JoyMood.BORED,
            5
        );

        add(
            "Discover Something New",
            "Explore an unfamiliar topic in Curiosity World.",
            JoyMood.BORED,
            10
        );

        add(
            "Photography Challenge",
            "Find an interesting everyday object and take a creative photograph.",
            JoyMood.BORED,
            10
        );

        // TIRED

        add(
            "Screen Break",
            "Look away from your screen and rest your eyes comfortably.",
            JoyMood.TIRED,
            5
        );

        add(
            "Restful Moment",
            "Sit somewhere comfortable and enjoy a short break.",
            JoyMood.TIRED,
            5
        );

        add(
            "Enjoy a Calm Song",
            "Listen to a relaxing piece of music at a comfortable volume.",
            JoyMood.TIRED,
            5
        );

        // ENERGETIC

        add(
            "Dance Break",
            "Enjoy moving to your favourite song in a safe space.",
            JoyMood.ENERGETIC,
            5
        );

        add(
            "Mini Walk",
            "Enjoy a short walk in a safe and comfortable environment.",
            JoyMood.ENERGETIC,
            10
        );

        add(
            "Creative Energy",
            "Use your energy to begin a small creative project.",
            JoyMood.ENERGETIC,
            10
        );

        System.out.println(
            "WonderVerse Joy World activities initialized."
        );
    }

    private void add(
        String title,
        String description,
        JoyMood mood,
        int duration
    ) {

        if (repository.existsByTitle(title)) {

            return;
        }

        JoyActivity activity = new JoyActivity();

        activity.setTitle(title);

        activity.setDescription(description);

        activity.setMood(mood);

        activity.setDurationMinutes(duration);

        activity.setXpReward(10);

        activity.setActive(true);

        repository.save(activity);
    }
}