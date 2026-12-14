package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.QuizQuestion;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.repository.QuizQuestionRepository;

@Component
public class QuizDataInitializer
        implements CommandLineRunner {

    private final QuizQuestionRepository repository;

    public QuizDataInitializer(
        QuizQuestionRepository repository
    ) {

        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        // SPACE

        add(
            TopicCategory.SPACE,
            "What is the boundary of a black hole called?",
            "Photon sphere",
            "Event horizon",
            "Accretion disk",
            "Magnetic field",
            "B",
            "The event horizon is the boundary beyond which signals cannot escape."
        );

        add(
            TopicCategory.SPACE,
            "Which planet is the largest in our solar system?",
            "Earth",
            "Saturn",
            "Jupiter",
            "Neptune",
            "C",
            "Jupiter is the largest planet in our solar system."
        );

        add(
            TopicCategory.SPACE,
            "What is the closest star to Earth?",
            "The Sun",
            "Sirius",
            "Polaris",
            "Betelgeuse",
            "A",
            "The Sun is our nearest star."
        );

        add(
            TopicCategory.SPACE,
            "What galaxy contains our solar system?",
            "Andromeda",
            "Whirlpool",
            "Sombrero",
            "Milky Way",
            "D",
            "Our solar system is located in the Milky Way galaxy."
        );

        add(
            TopicCategory.SPACE,
            "What primarily causes ocean tides on Earth?",
            "Solar wind",
            "Gravitational attraction of the Moon",
            "Earth's magnetic field",
            "Ocean temperature",
            "B",
            "The Moon's gravity is the main driver of ocean tides, with the Sun also contributing."
        );

        // SCIENCE

        add(
            TopicCategory.SCIENCE,
            "What is the chemical formula of water?",
            "CO2",
            "O2",
            "H2O",
            "NaCl",
            "C",
            "Water consists of two hydrogen atoms and one oxygen atom."
        );

        add(
            TopicCategory.SCIENCE,
            "Which force attracts objects toward Earth?",
            "Gravity",
            "Friction",
            "Magnetism",
            "Electricity",
            "A",
            "Gravity attracts objects with mass toward one another."
        );

        add(
            TopicCategory.SCIENCE,
            "What is the basic structural unit of living organisms?",
            "Atom",
            "Tissue",
            "Organ",
            "Cell",
            "D",
            "Cells are the basic structural and functional units of living organisms."
        );

        add(
            TopicCategory.SCIENCE,
            "Which gas do humans need for aerobic respiration?",
            "Nitrogen",
            "Oxygen",
            "Helium",
            "Hydrogen",
            "B",
            "Oxygen is used in aerobic cellular respiration to help release energy."
        );

        add(
            TopicCategory.SCIENCE,
            "Which travels fastest in a vacuum?",
            "Sound",
            "Ocean waves",
            "Light",
            "Wind",
            "C",
            "Light travels through a vacuum at approximately 300000 kilometers per second."
        );

        // TECHNOLOGY

        add(
            TopicCategory.TECHNOLOGY,
            "What does AI stand for?",
            "Artificial Intelligence",
            "Automatic Internet",
            "Advanced Integration",
            "Applied Information",
            "A",
            "Artificial intelligence refers to machines performing tasks associated with human intelligence."
        );

        add(
            TopicCategory.TECHNOLOGY,
            "Which language is commonly used to query relational databases?",
            "HTML",
            "CSS",
            "XML",
            "SQL",
            "D",
            "SQL is used to query and manage relational databases."
        );

        add(
            TopicCategory.TECHNOLOGY,
            "What does CPU stand for?",
            "Computer Power Unit",
            "Central Processing Unit",
            "Control Program Utility",
            "Central Protocol User",
            "B",
            "The CPU executes instructions and performs computations."
        );

        add(
            TopicCategory.TECHNOLOGY,
            "Which protocol provides encrypted web communication?",
            "HTTP",
            "FTP",
            "HTTPS",
            "SMTP",
            "C",
            "HTTPS uses TLS to protect communication between clients and servers."
        );

        add(
            TopicCategory.TECHNOLOGY,
            "Which technology is commonly used for version control?",
            "Git",
            "MySQL",
            "React",
            "CSS",
            "A",
            "Git tracks changes in files and supports collaborative software development."
        );

        // PSYCHOLOGY

        add(
            TopicCategory.PSYCHOLOGY,
            "What is confirmation bias?",
            "Forgetting all memories",
            "Learning a new language",
            "Sleeping during the day",
            "Favoring information that supports existing beliefs",
            "D",
            "Confirmation bias involves favoring information that confirms existing beliefs."
        );

        add(
            TopicCategory.PSYCHOLOGY,
            "Which sleep stage is often associated with vivid dreaming?",
            "REM sleep",
            "Quiet wakefulness",
            "Exercise",
            "Meditation",
            "A",
            "Vivid dreams are often associated with REM sleep, although dreaming also occurs in other stages."
        );

        add(
            TopicCategory.PSYCHOLOGY,
            "What is intrinsic motivation?",
            "Working only for money",
            "Doing something because it is personally rewarding",
            "Following every instruction",
            "Avoiding all challenges",
            "B",
            "Intrinsic motivation comes from interest or satisfaction in the activity itself."
        );

        add(
            TopicCategory.PSYCHOLOGY,
            "Which learning technique spreads practice across multiple sessions?",
            "Massed practice",
            "Random guessing",
            "Spaced practice",
            "Passive reading only",
            "C",
            "Spaced practice distributes learning over time and can improve long-term retention."
        );

        add(
            TopicCategory.PSYCHOLOGY,
            "What does empathy involve?",
            "Ignoring emotions",
            "Avoiding communication",
            "Winning every argument",
            "Understanding another person's feelings or perspective",
            "D",
            "Empathy involves understanding or sharing aspects of another person's emotional experience."
        );

        // NATURE

        add(
            TopicCategory.NATURE,
            "Which process allows plants to convert light into chemical energy?",
            "Photosynthesis",
            "Evaporation",
            "Digestion",
            "Condensation",
            "A",
            "Photosynthesis converts light energy into chemical energy."
        );

        add(
            TopicCategory.NATURE,
            "Which is the largest living animal?",
            "African elephant",
            "Giraffe",
            "Blue whale",
            "Great white shark",
            "C",
            "The blue whale is the largest known living animal."
        );

        add(
            TopicCategory.NATURE,
            "What is biodiversity?",
            "The temperature of oceans",
            "The variety of living organisms",
            "The movement of clouds",
            "The amount of rainfall",
            "B",
            "Biodiversity describes the variety of life at genetic, species and ecosystem levels."
        );

        add(
            TopicCategory.NATURE,
            "Which insects are important pollinators?",
            "Termites",
            "Silverfish",
            "Fleas",
            "Bees",
            "D",
            "Many bee species transfer pollen between flowers, supporting plant reproduction."
        );

        add(
            TopicCategory.NATURE,
            "Which ecosystem is characterized by permafrost in many regions?",
            "Tundra",
            "Tropical rainforest",
            "Coral reef",
            "Mangrove forest",
            "A",
            "Many tundra regions contain permafrost, which is ground that remains frozen for extended periods."
        );

        // HISTORY

        add(
            TopicCategory.HISTORY,
            "In which year did India gain independence?",
            "1950",
            "1945",
            "1947",
            "1962",
            "C",
            "India gained independence from British rule on 15 August 1947."
        );

        add(
            TopicCategory.HISTORY,
            "Which ancient civilization built the Great Pyramid of Giza?",
            "Ancient Egyptians",
            "Romans",
            "Vikings",
            "Aztecs",
            "A",
            "The Great Pyramid was built during ancient Egypt's Old Kingdom."
        );

        add(
            TopicCategory.HISTORY,
            "Who is credited with developing movable metal type printing in fifteenth-century Europe?",
            "Isaac Newton",
            "Galileo Galilei",
            "Albert Einstein",
            "Johannes Gutenberg",
            "D",
            "Gutenberg developed an influential movable metal type printing system in Europe."
        );

        add(
            TopicCategory.HISTORY,
            "In which year did humans first land on the Moon?",
            "1957",
            "1969",
            "1975",
            "1981",
            "B",
            "Apollo 11 landed humans on the Moon in July 1969."
        );

        add(
            TopicCategory.HISTORY,
            "Which city was an important center of the Italian Renaissance?",
            "Florence",
            "Sydney",
            "Tokyo",
            "Toronto",
            "A",
            "Florence was a major center of Renaissance art, architecture and scholarship."
        );

        System.out.println(
            "WonderVerse quiz questions initialized."
        );
    }

    private void add(

        TopicCategory category,

        String question,

        String optionA,

        String optionB,

        String optionC,

        String optionD,

        String correctOption,

        String explanation

    ) {

        if (repository.existsByQuestion(question)) {
            return;
        }

        QuizQuestion item = new QuizQuestion();

        item.setCategory(category);

        item.setQuestion(question);

        item.setOptionA(optionA);

        item.setOptionB(optionB);

        item.setOptionC(optionC);

        item.setOptionD(optionD);

        item.setCorrectOption(correctOption);

        item.setExplanation(explanation);

        item.setActive(true);

        repository.save(item);
    }
}