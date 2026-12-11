package com.wonderverse.config;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.Interest;
import com.wonderverse.repository.InterestRepository;

@Component
public class InterestDataInitializer
        implements CommandLineRunner {

    private final InterestRepository interestRepository;

    public InterestDataInitializer(
            InterestRepository interestRepository) {

        this.interestRepository = interestRepository;
    }

    @Override
    public void run(String... args) {

        List<String> interests = List.of(
            "Technology",
            "Travel",
            "Photography",
            "Science",
            "Music",
            "Art",
            "Gaming",
            "Food",
            "Fitness",
            "Nature",
            "Movies",
            "Books",
            "History",
            "Space",
            "Culture",
            "Cooking",
            "Writing",
            "Sports",
            "Meditation",
            "Learning"
        );

        for (String name : interests) {

            if (!interestRepository.existsByName(name)) {

                interestRepository.save(
                    new Interest(name)
                );
            }
        }

        System.out.println(
            "WonderVerse interests initialized successfully."
        );
    }
}