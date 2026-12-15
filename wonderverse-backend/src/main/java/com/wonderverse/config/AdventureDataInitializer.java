package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.AdventureQuest;
import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.Mood;
import com.wonderverse.repository.AdventureQuestRepository;

@Component
public class AdventureDataInitializer
        implements CommandLineRunner {

    private final AdventureQuestRepository repository;

    public AdventureDataInitializer(
            AdventureQuestRepository repository) {

        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        addQuest(
            "The Mindful Explorer",
            "Discover details you normally overlook.",
            "Choose a familiar walking area.\n"
            + "Walk slowly for 15 minutes.\n"
            + "Notice five interesting things.\n"
            + "Write a short reflection.",
            "Nature",
            Mood.RELAXED,
            AdventurePreference.OUTDOOR,
            15
        );

        addQuest(
            "A Journey Through Music",
            "Reconnect with yourself through music.",
            "Choose three favourite songs.\n"
            + "Listen without distractions.\n"
            + "Write how the songs made you feel.",
            "Music",
            Mood.STRESSED,
            AdventurePreference.INDOOR,
            10
        );

        addQuest(
            "The Curious Mind",
            "Learn something you never knew before.",
            "Choose an unfamiliar topic.\n"
            + "Research it using reliable sources.\n"
            + "Write three surprising facts.",
            "Learning",
            Mood.CURIOUS,
            AdventurePreference.INDOOR,
            15
        );

        addQuest(
            "Photography Explorer",
            "Tell a story through photographs.",
            "Choose a theme.\n"
            + "Capture five interesting details.\n"
            + "Arrange them into a visual story.",
            "Photography",
            Mood.CREATIVE,
            AdventurePreference.ANYWHERE,
            30
        );

        addQuest(
            "Nature Discovery",
            "Explore the natural world around you.",
            "Visit a familiar safe outdoor area.\n"
            + "Observe different plants.\n"
            + "Record three observations.",
            "Nature",
            Mood.ENERGETIC,
            AdventurePreference.OUTDOOR,
            30
        );

        addQuest(
            "The Gratitude Journal",
            "Reflect on meaningful moments.",
            "Write three things you appreciate.\n"
            + "Describe one positive memory.\n"
            + "Choose one small goal for tomorrow.",
            "Writing",
            Mood.STRESSED,
            AdventurePreference.ANYWHERE,
            10
        );

        addQuest(
            "Code Something New",
            "Challenge your programming skills.",
            "Choose a small coding problem.\n"
            + "Try solving it independently.\n"
            + "Test and document your solution.",
            "Technology",
            Mood.CURIOUS,
            AdventurePreference.INDOOR,
            30
        );

        addQuest(
            "Creative Sketchbook",
            "Express your imagination through art.",
            "Choose an everyday object.\n"
            + "Draw it in your own style.\n"
            + "Give your artwork a title.",
            "Art",
            Mood.CREATIVE,
            AdventurePreference.INDOOR,
            15
        );

        addQuest(
            "Kitchen Explorer",
            "Discover a new cooking experience.",
            "Choose a simple familiar recipe.\n"
            + "Prepare it safely.\n"
            + "Write what you learned.",
            "Cooking",
            Mood.BORED,
            AdventurePreference.INDOOR,
            30
        );

        addQuest(
            "Around the World",
            "Virtually explore another country.",
            "Choose a country.\n"
            + "Learn about its culture and food.\n"
            + "Record three interesting traditions.",
            "Travel",
            Mood.CURIOUS,
            AdventurePreference.INDOOR,
            30
        );

        addQuest(
            "The Reading Escape",
            "Spend quality time with a book.",
            "Choose a book or short story.\n"
            + "Read without distractions.\n"
            + "Summarize your favourite part.",
            "Books",
            Mood.RELAXED,
            AdventurePreference.ANYWHERE,
            30
        );

        addQuest(
            "Movement Break",
            "Refresh yourself with gentle movement.",
            "Choose comfortable movements.\n"
            + "Move at your own pace.\n"
            + "Take breaks whenever needed.",
            "Fitness",
            Mood.ENERGETIC,
            AdventurePreference.ANYWHERE,
            10
        );

        addQuest(
            "History Detective",
            "Discover the history of an everyday object.",
            "Choose an object around you.\n"
            + "Research its origins.\n"
            + "Create a short timeline.",
            "History",
            Mood.BORED,
            AdventurePreference.ANYWHERE,
            15
        );

        addQuest(
            "Build a Mini Project",
            "Transform an idea into a small prototype.",
            "Choose a simple project idea.\n"
            + "Plan its features.\n"
            + "Build a small working prototype.",
            "Technology",
            Mood.CREATIVE,
            AdventurePreference.INDOOR,
            60
        );

        addQuest(
            "Your Personal Discovery Day",
            "Spend time exploring a favourite subject.",
            "Choose a subject you enjoy.\n"
            + "Research and practise something new.\n"
            + "Take breaks.\n"
            + "Document your discoveries.",
            "Learning",
            Mood.CURIOUS,
            AdventurePreference.ANYWHERE,
            120
        );

        addQuest("Street Stories: Mini Vlog", "Document a public-space issue constructively", "From a safe pedestrian area, observe an issue such as litter or an inaccessible footpath. Record a short narration or storyboard without identifiable strangers, plates or addresses. Suggest one practical improvement. Upload a non-identifying still image if desired.", "Community", Mood.CURIOUS, AdventurePreference.OUTDOOR, 30);
        addQuest("Cardboard Arcade", "Build a tabletop game from reused cardboard", "Design a simple scoring game. Use safe materials and test three rounds. Photograph your prototype.", "Craft", Mood.CREATIVE, AdventurePreference.INDOOR, 60);
        addQuest("Pocket Art Gallery", "Create three miniature artworks", "Choose a theme, draw three small pieces and arrange them into a gallery.", "Art", Mood.CREATIVE, AdventurePreference.INDOOR, 30);
        addQuest("Paper Bridge Challenge", "Test a paper bridge design", "Fold paper into two bridge designs. Test with small coins on a table and compare results.", "Engineering", Mood.CURIOUS, AdventurePreference.INDOOR, 30);
        addQuest("Neighbourhood Accessibility Audit", "Notice barriers on a familiar route", "Stay on safe public footpaths. Note obstacles and suggest accessible alternatives. Do not photograph people without consent.", "Community", Mood.CURIOUS, AdventurePreference.OUTDOOR, 30);
        addQuest("Recycled Desk Organizer", "Make useful storage from clean packaging", "Use clean cardboard and tape to create a desk organizer. Avoid sharp tools unless safely supervised.", "Craft", Mood.CREATIVE, AdventurePreference.INDOOR, 30);
        addQuest("Soundscape Sketch", "Draw the sounds around you", "Listen from a comfortable safe spot. Translate five sounds into shapes and colours.", "Art", Mood.RELAXED, AdventurePreference.ANYWHERE, 15);
        addQuest("Invent a Board Game", "Create rules for a small original game", "Draw a board, make tokens, define a win condition and play a test round.", "Games", Mood.CREATIVE, AdventurePreference.INDOOR, 60);
        addQuest("One Minute Nature Film", "Tell a tiny story about nature", "Film a plant or landscape from a safe spot. Avoid disturbing wildlife. Write a caption or upload a still.", "Photography", Mood.CURIOUS, AdventurePreference.OUTDOOR, 30);
        addQuest("Repair Cafe Plan", "Design a community repair event", "List common repair needs, safe activities and a possible venue. Make a poster without collecting personal data.", "Community", Mood.CREATIVE, AdventurePreference.INDOOR, 30);
        addQuest("Origami Zoo", "Fold three paper animals", "Use paper folding instructions and arrange your animals into a scene.", "Craft", Mood.RELAXED, AdventurePreference.INDOOR, 30);
        addQuest("Design a Better Bus Stop", "Sketch an inclusive bus stop", "Observe from a safe location or use your imagination. Sketch shade, seating and accessible information.", "Design", Mood.CREATIVE, AdventurePreference.ANYWHERE, 30);

        System.out.println(
            "WonderVerse adventure quests initialized."
        );
    }

    private void addQuest(
            String title,
            String description,
            String instructions,
            String category,
            Mood mood,
            AdventurePreference environment,
            int duration) {

        if (repository.existsByTitle(title)) {
            return;
        }

        AdventureQuest quest = new AdventureQuest();

        quest.setTitle(title);
        quest.setDescription(description);
        quest.setInstructions(instructions);
        quest.setCategory(category);
        quest.setMood(mood);
        quest.setEnvironment(environment);
        quest.setDurationMinutes(duration);
        quest.setXpReward(duration * 2);
        quest.setActive(true);

        quest.setSafetyTip(
            "Choose a safe and accessible environment. "
            + "Adapt the activity to your comfort and abilities. "
            + "Respect other people's privacy."
        );

        repository.save(quest);
    }
}