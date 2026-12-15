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

        add(TopicCategory.SPACE, "Which planet has the Great Red Spot?", "Venus", "Mars", "Mercury", "Jupiter", "D", "Correct answer: Jupiter.");
        add(TopicCategory.SPACE, "What powers the Sun?", "Electric batteries", "Friction", "Nuclear fusion", "Combustion", "C", "Correct answer: Nuclear fusion.");
        add(TopicCategory.SPACE, "Which galaxy contains our solar system?", "Andromeda", "Sombrero", "Whirlpool", "Milky Way", "D", "Correct answer: Milky Way.");
        add(TopicCategory.SPACE, "What is a light-year a unit of?", "Time", "Mass", "Distance", "Temperature", "C", "Correct answer: Distance.");
        add(TopicCategory.SPACE, "Which planet is closest to the Sun?", "Earth", "Mars", "Saturn", "Mercury", "D", "Correct answer: Mercury.");
        add(TopicCategory.SCIENCE, "What is the chemical symbol for gold?", "Ag", "O", "Fe", "Au", "D", "Correct answer: Au.");
        add(TopicCategory.SCIENCE, "What carries oxygen in human blood?", "Starch", "Insulin", "Hemoglobin", "Keratin", "C", "Correct answer: Hemoglobin.");
        add(TopicCategory.SCIENCE, "Which gas do plants absorb for photosynthesis?", "Helium", "Argon", "Carbon dioxide", "Neon", "C", "Correct answer: Carbon dioxide.");
        add(TopicCategory.SCIENCE, "What is the SI unit of force?", "Newton", "Joule", "Watt", "Pascal", "A", "Correct answer: Newton.");
        add(TopicCategory.SCIENCE, "Which organ pumps blood?", "Liver", "Kidney", "Heart", "Lung", "C", "Correct answer: Heart.");
        add(TopicCategory.TECHNOLOGY, "What does DNS resolve?", "Images to sound", "Passwords to usernames", "Files to folders", "Domain names to IP addresses", "D", "Correct answer: Domain names to IP addresses.");
        add(TopicCategory.TECHNOLOGY, "Which data structure uses FIFO?", "Set", "Tree", "Stack", "Queue", "D", "Correct answer: Queue.");
        add(TopicCategory.TECHNOLOGY, "What does HTTPS use to protect data in transit?", "SQL", "HTML", "TLS", "CSS", "C", "Correct answer: TLS.");
        add(TopicCategory.TECHNOLOGY, "Which language is used to query relational databases?", "HTML", "SVG", "CSS", "SQL", "D", "Correct answer: SQL.");
        add(TopicCategory.TECHNOLOGY, "What does RAM store?", "Working data temporarily", "Only permanent backups", "Only network cables", "Only printed pages", "A", "Correct answer: Working data temporarily.");
        add(TopicCategory.PSYCHOLOGY, "What is spaced practice?", "Skipping sleep", "Learning across separated sessions", "Avoiding recall", "Studying once only", "B", "Correct answer: Learning across separated sessions.");
        add(TopicCategory.PSYCHOLOGY, "What is confirmation bias?", "Random guessing", "Physical fatigue", "Perfect recall", "Favoring evidence supporting existing beliefs", "D", "Correct answer: Favoring evidence supporting existing beliefs.");
        add(TopicCategory.PSYCHOLOGY, "What is working memory?", "Permanent archive", "Visual acuity", "Temporary mental workspace", "Muscle strength", "C", "Correct answer: Temporary mental workspace.");
        add(TopicCategory.PSYCHOLOGY, "What is empathy?", "Winning arguments", "Ignoring feelings", "Always agreeing", "Understanding another perspective", "D", "Correct answer: Understanding another perspective.");
        add(TopicCategory.PSYCHOLOGY, "What is retrieval practice?", "Recalling learned information", "Only rereading", "Copying without thinking", "Avoiding tests", "A", "Correct answer: Recalling learned information.");
        add(TopicCategory.NATURE, "Which animals are pollinators?", "Many bees", "All whales", "All snakes", "All sharks", "A", "Correct answer: Many bees.");
        add(TopicCategory.NATURE, "What is an ecosystem?", "Organisms and their environment", "Only rainfall", "Only soil", "Only a single animal", "A", "Correct answer: Organisms and their environment.");
        add(TopicCategory.NATURE, "Which process releases water vapor from leaves?", "Combustion", "Sedimentation", "Freezing", "Transpiration", "D", "Correct answer: Transpiration.");
        add(TopicCategory.NATURE, "What do decomposers do?", "Stop rainfall", "Make rocks orbit", "Break down organic matter", "Create sunlight", "C", "Correct answer: Break down organic matter.");
        add(TopicCategory.NATURE, "Which habitat is dominated by salt-tolerant coastal trees?", "Desert", "Mangrove", "Tundra", "Alpine meadow", "B", "Correct answer: Mangrove.");
        add(TopicCategory.HISTORY, "Which civilization developed cuneiform writing?", "Vikings", "Romans", "Sumerians", "Incas", "C", "Correct answer: Sumerians.");
        add(TopicCategory.HISTORY, "Where did the Industrial Revolution begin?", "Japan", "Australia", "Brazil", "Britain", "D", "Correct answer: Britain.");
        add(TopicCategory.HISTORY, "Which empire built many roads across ancient Europe?", "Inca Empire", "Aztec Empire", "Roman Empire", "Mali Empire", "C", "Correct answer: Roman Empire.");
        add(TopicCategory.HISTORY, "Which city was formerly called Constantinople?", "Oslo", "Madrid", "Istanbul", "Paris", "C", "Correct answer: Istanbul.");
        add(TopicCategory.HISTORY, "Which civilization built Machu Picchu?", "Inca", "Roman", "Egyptian", "Viking", "A", "Correct answer: Inca.");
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