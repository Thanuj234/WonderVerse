package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.Country;
import com.wonderverse.entity.CulturalExperience;
import com.wonderverse.enums.CulturalExperienceType;
import com.wonderverse.repository.CountryRepository;
import com.wonderverse.repository.CulturalExperienceRepository;

@Component
@Order(100)
public class CulturalDataInitializer
        implements CommandLineRunner {

    private final CountryRepository countryRepository;

    private final CulturalExperienceRepository
        experienceRepository;

    public CulturalDataInitializer(

        CountryRepository countryRepository,

        CulturalExperienceRepository experienceRepository

    ) {

        this.countryRepository = countryRepository;

        this.experienceRepository = experienceRepository;
    }

    @Override
    public void run(String... args) {

        seed(
            "IN",
            "Life in an Indian neighborhood",
            "Explore a local market, regional languages, "
            + "street food and community gatherings.",
            """
            7:00 AM | Begin with tea or a regional breakfast.
            9:00 AM | Explore a busy neighborhood market.
            1:00 PM | Discover a regional lunch.
            5:00 PM | Learn about local arts and traditions.
            8:00 PM | Reflect on family and community life.
            """,
            "Create an Indian-inspired rangoli",
            """
            1. Learn about the meaning of rangoli.
            2. Draw a simple geometric pattern on paper.
            3. Add colors using pencils or crayons.
            4. Write about what you discovered.
            """
        );

        seed(
            "JP",
            "Everyday life in Japan",
            "Discover neighborhood shops, train journeys, "
            + "seasonal foods and everyday etiquette.",
            """
            7:00 AM | Explore a Japanese breakfast.
            9:00 AM | Discover the morning train commute.
            12:30 PM | Learn about bento lunches.
            6:00 PM | Explore a neighborhood shopping street.
            9:00 PM | Reflect on your cultural journey.
            """,
            "Learn the art of origami",
            """
            1. Find a square piece of paper.
            2. Learn about Japanese paper folding.
            3. Try folding a simple paper crane or boat.
            4. Describe your experience and what you learned.
            """
        );

        seed(
            "IT",
            "A neighborhood in Italy",
            "Explore local cafes, historic streets, "
            + "regional food and community spaces.",
            """
            8:00 AM | Discover an Italian cafe breakfast.
            10:00 AM | Explore a historic town square.
            1:00 PM | Learn about regional pasta dishes.
            5:00 PM | Discover local art and architecture.
            8:00 PM | Explore evening dining traditions.
            """,
            "Design an Italian-inspired menu",
            """
            1. Choose an Italian region.
            2. Discover three traditional dishes.
            3. Design a small menu using those dishes.
            4. Explain what makes the cuisine interesting.
            """
        );

        seed(
            "BR",
            "Community and creativity in Brazil",
            "Discover local music, public spaces, "
            + "regional food and diverse cultural influences.",
            """
            7:00 AM | Discover Brazilian breakfast foods.
            10:00 AM | Explore a neighborhood market.
            1:00 PM | Learn about regional cuisine.
            5:00 PM | Discover samba and other music traditions.
            8:00 PM | Reflect on Brazilian cultural diversity.
            """,
            "Discover Brazilian music",
            """
            1. Learn about samba or bossa nova.
            2. Listen to a publicly available performance.
            3. Identify instruments or rhythmic patterns.
            4. Describe how the music made you feel.
            """
        );

        seed(
            "KR",
            "Tradition and modern life in South Korea",
            "Explore Korean markets, writing, "
            + "traditional clothing and contemporary arts.",
            """
            7:00 AM | Discover Korean breakfast options.
            9:00 AM | Explore city transportation.
            12:00 PM | Learn about bibimbap.
            5:00 PM | Discover a traditional market.
            8:00 PM | Explore Korean music or cinema.
            """,
            "Discover Hangul",
            """
            1. Learn the history of the Korean alphabet.
            2. Explore five basic Hangul characters.
            3. Practice writing the characters on paper.
            4. Reflect on how the writing system works.
            """
        );

        seed(
            "NO",
            "Outdoor life in Norway",
            "Explore coastal communities, outdoor recreation "
            + "and the relationship between people and nature.",
            """
            7:00 AM | Discover Norwegian breakfast foods.
            10:00 AM | Explore a virtual fjord landscape.
            1:00 PM | Learn about local seafood traditions.
            4:00 PM | Discover outdoor recreation.
            8:00 PM | Reflect on seasonal changes in daylight.
            """,
            "Create a nature journal",
            """
            1. Learn about Norwegian fjords.
            2. Observe nature near your home or window.
            3. Sketch or describe three natural features.
            4. Reflect on the importance of outdoor spaces.
            """
        );

        seed(
            "FR",
            "A day in a French neighborhood",
            "Discover local bakeries, markets, museums "
            + "and regional culinary traditions.",
            """
            8:00 AM | Discover a neighborhood bakery.
            10:00 AM | Explore a local market.
            1:00 PM | Learn about regional French dishes.
            4:00 PM | Discover art and architecture.
            8:00 PM | Reflect on the day's discoveries.
            """,
            "Create a French-inspired postcard",
            """
            1. Choose a French landmark or region.
            2. Learn one interesting fact about it.
            3. Draw a postcard featuring your discovery.
            4. Write a short message describing the place.
            """
        );

        seed(
            "AU",
            "Life across Australia's diverse communities",
            "Explore coastal cities, wildlife, community "
            + "spaces and Australia's diverse cultures.",
            """
            7:00 AM | Discover Australian breakfast options.
            10:00 AM | Explore a coastal landscape.
            1:00 PM | Learn about multicultural cuisines.
            4:00 PM | Discover native wildlife.
            8:00 PM | Reflect on environmental conservation.
            """,
            "Discover Australian wildlife",
            """
            1. Choose a native Australian animal.
            2. Learn about its habitat and behavior.
            3. Create a small illustrated fact sheet.
            4. Describe why protecting its habitat matters.
            """
        );

        System.out.println(
            "WonderVerse cultural experiences initialized."
        );
    }

    private void seed(

        String code,
        String localTitle,
        String localContent,
        String parallelDay,
        String activityTitle,
        String activityContent

    ) {

        Country country = countryRepository

            .findByCountryCodeIgnoreCase(code)

            .orElseThrow(() ->
                new IllegalStateException(
                    "Missing country: " + code
                )
            );

        saveExperience(
            country,
            CulturalExperienceType.LOCAL_EYES,
            localTitle,
            "Discover everyday life in " + country.getName(),
            localContent,
            5
        );

        saveExperience(
            country,
            CulturalExperienceType.PARALLEL_DAY,
            "A parallel day in " + country.getName(),
            "Explore an illustrative morning-to-night journey.",
            parallelDay,
            10
        );

        saveExperience(
            country,
            CulturalExperienceType.CULTURAL_ACTIVITY,
            activityTitle,
            "Try a beginner-friendly cultural activity.",
            activityContent,
            15
        );
    }

    private void saveExperience(

        Country country,
        CulturalExperienceType type,
        String title,
        String description,
        String content,
        int duration

    ) {

        if (experienceRepository.existsByCountryIdAndType(
                country.getId(), type)) {

            return;
        }

        CulturalExperience experience =
            new CulturalExperience();

        experience.setCountry(country);

        experience.setType(type);

        experience.setTitle(title);

        experience.setDescription(description);

        experience.setContent(content);

        experience.setDurationMinutes(duration);

        experienceRepository.save(experience);
    }
}