package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.KnowledgeTopic;
import com.wonderverse.entity.TopicConnection;
import com.wonderverse.enums.TopicCategory;
import com.wonderverse.repository.KnowledgeTopicRepository;
import com.wonderverse.repository.TopicConnectionRepository;

@Component
public class KnowledgeDataInitializer
        implements CommandLineRunner {

    private final KnowledgeTopicRepository topicRepository;

    private final TopicConnectionRepository connectionRepository;

    public KnowledgeDataInitializer(
        KnowledgeTopicRepository topicRepository,
        TopicConnectionRepository connectionRepository
    ) {
        this.topicRepository = topicRepository;
        this.connectionRepository = connectionRepository;
    }

    @Override
    public void run(String... args) {

        initializeTopics();

        initializeConnections();

        System.out.println(
            "WonderVerse Knowledge Galaxy initialized."
        );
    }

    private void initializeTopics() {

        addTopic(
            "What are black holes?",
            "black-holes",
            TopicCategory.SPACE,
            "Discover objects with gravity so strong that even light cannot escape.",
            """
            A black hole is a region of spacetime where gravity
            is so strong that nothing can escape from inside
            its event horizon, including light.

            Some black holes form when massive stars collapse
            at the end of their lives.

            Scientists study black holes through their effects
            on nearby matter, stars and light.

            Black holes help researchers understand gravity,
            spacetime and the evolution of galaxies.
            """,
            "Many large galaxies contain supermassive black holes.",
            "https://science.nasa.gov/universe/",
            5
        );

        addTopic(
            "Why does time behave differently?",
            "time-dilation",
            TopicCategory.SPACE,
            "Explore the relationship between time, motion and gravity.",
            """
            According to relativity, different observers can
            measure different amounts of elapsed time.

            Relative motion and gravity influence clock rates.

            These effects are measurable and are important
            in satellite navigation technologies.
            """,
            "GPS systems account for relativistic clock differences.",
            "https://science.nasa.gov/",
            5
        );

        addTopic(
            "How does DNA store information?",
            "dna-information",
            TopicCategory.SCIENCE,
            "Understand the biological instructions inside living organisms.",
            """
            DNA stores genetic information using four
            chemical bases.

            The sequence of these bases contains information
            used by cells to produce functional molecules.

            DNA can be copied during cell division,
            allowing genetic information to be inherited.
            """,
            "Different genes can be active in different cells.",
            "https://www.genome.gov/",
            4
        );

        addTopic(
            "The science of electricity",
            "electricity",
            TopicCategory.SCIENCE,
            "Discover how electric charges power our modern world.",
            """
            Electricity involves electric charges
            and their interactions.

            Current is the rate of flow of electric charge.

            Voltage describes electric potential difference,
            while resistance opposes current flow.

            Electrical energy can be converted into
            light, heat and motion.
            """,
            "Lightning is a natural electrical discharge.",
            "https://www.eia.gov/energyexplained/electricity/",
            4
        );

        addTopic(
            "How does artificial intelligence learn?",
            "artificial-intelligence",
            TopicCategory.TECHNOLOGY,
            "Understand the basic principles behind machine learning.",
            """
            Artificial intelligence includes computer systems
            designed to perform tasks associated with intelligence.

            Machine learning models learn patterns from data.

            During training, models adjust their parameters
            to improve performance on a particular objective.

            Evaluation helps measure how well a model
            generalizes to new examples.
            """,
            "Some AI systems use programmed rules instead of machine learning.",
            "https://developers.google.com/machine-learning/crash-course",
            5
        );

        addTopic(
            "How does the internet work?",
            "internet",
            TopicCategory.TECHNOLOGY,
            "Follow information as it travels between connected devices.",
            """
            The internet is a global network
            of interconnected computer networks.

            Information is transmitted in packets.

            Routers forward packets between networks.

            Protocols such as IP, TCP and HTTP
            define different aspects of communication.
            """,
            "The internet and the World Wide Web are not identical.",
            "https://developer.mozilla.org/",
            5
        );

        addTopic(
            "Why do we dream?",
            "dreams",
            TopicCategory.PSYCHOLOGY,
            "Explore the relationship between sleep and the mind.",
            """
            Dreams involve thoughts, images,
            emotions and sensations during sleep.

            Vivid dreams are often associated with REM sleep.

            Researchers study possible connections
            between dreaming, memory and emotion.

            There is no single universally accepted
            explanation for why humans dream.
            """,
            "Dreams can occur during REM and non-REM sleep.",
            "https://www.ninds.nih.gov/",
            4
        );

        addTopic(
            "How does human memory work?",
            "human-memory",
            TopicCategory.PSYCHOLOGY,
            "Understand how we learn and retrieve information.",
            """
            Memory involves encoding, storing
            and retrieving information.

            Working memory temporarily holds
            and manipulates information.

            Long-term memory preserves knowledge,
            skills and personal experiences.

            Active recall and spaced repetition
            can support learning.
            """,
            "Retrieving memories can sometimes change them.",
            "https://www.apa.org/",
            4
        );

        addTopic(
            "How do living organisms produce light?",
            "bioluminescence",
            TopicCategory.NATURE,
            "Discover the natural phenomenon of living light.",
            """
            Bioluminescence is light produced
            by living organisms through chemical reactions.

            It occurs in fireflies, some fungi
            and many marine organisms.

            Organisms may use light for communication,
            attracting prey or avoiding predators.
            """,
            "Some marine organisms use light-producing bacteria.",
            "https://oceanexplorer.noaa.gov/",
            5
        );

        addTopic(
            "Why are forests important?",
            "forests",
            TopicCategory.NATURE,
            "Explore how forests support Earth's ecosystems.",
            """
            Forests provide habitats and support biodiversity.

            Trees absorb carbon dioxide during photosynthesis.

            Forests influence water cycles,
            soil stability and local climate.

            Healthy forests support wildlife
            and human communities.
            """,
            "Forest soils can store substantial amounts of carbon.",
            "https://www.fao.org/forestry/en/",
            4
        );

        addTopic(
            "The history of the printing press",
            "printing-press",
            TopicCategory.HISTORY,
            "Discover how printing transformed access to knowledge.",
            """
            Printing technologies existed in East Asia
            before the European printing revolution.

            Gutenberg developed an influential movable
            metal type printing system in Europe.

            Printing helped reproduce written materials
            more efficiently and spread knowledge.
            """,
            "Movable type printing existed in East Asia before Gutenberg.",
            "https://www.loc.gov/",
            5
        );

        addTopic(
            "The evolution of human communication",
            "human-communication",
            TopicCategory.HISTORY,
            "Explore how humans developed new ways to share ideas.",
            """
            Humans communicate through speech,
            gestures, symbols and visual representations.

            Writing enabled information to be preserved.

            Printing, radio and telephones
            transformed communication.

            Digital networks now allow information
            to travel rapidly across the world.
            """,
            "Writing developed independently in several regions.",
            "https://www.si.edu/",
            5
        );
    }

    private void initializeConnections() {

        connect(
            "black-holes",
            "time-dilation",
            "Strong gravity near black holes affects the passage of time."
        );

        connect(
            "time-dilation",
            "electricity",
            "Precision electronic clocks help scientists measure relativistic time differences."
        );

        connect(
            "black-holes",
            "artificial-intelligence",
            "Machine learning can help astronomers analyze large observational datasets."
        );

        connect(
            "electricity",
            "internet",
            "Computers, routers and network infrastructure require electrical energy."
        );

        connect(
            "electricity",
            "artificial-intelligence",
            "AI systems depend on electronic computing hardware."
        );

        connect(
            "artificial-intelligence",
            "internet",
            "Internet infrastructure enables access to many AI-powered services."
        );

        connect(
            "artificial-intelligence",
            "human-memory",
            "Human learning and memory inspire some computational learning approaches."
        );

        connect(
            "artificial-intelligence",
            "dna-information",
            "Machine learning helps researchers analyze genetic sequences."
        );

        connect(
            "dreams",
            "human-memory",
            "Researchers investigate how dreaming relates to memory processing."
        );

        connect(
            "dna-information",
            "bioluminescence",
            "Genes encode proteins involved in biological light-producing reactions."
        );

        connect(
            "dna-information",
            "forests",
            "Genetic diversity contributes to the biodiversity of forest ecosystems."
        );

        connect(
            "bioluminescence",
            "forests",
            "Some fungi and insects found in forests produce biological light."
        );

        connect(
            "printing-press",
            "human-communication",
            "Printing transformed how people preserve and distribute written information."
        );

        connect(
            "printing-press",
            "internet",
            "Both technologies significantly expanded access to information."
        );

        connect(
            "human-communication",
            "internet",
            "Digital networks enable communication across geographical distances."
        );

        connect(
            "human-communication",
            "human-memory",
            "Language and communication allow knowledge to be shared and preserved beyond individual memory."
        );
    }

    private void addTopic(
        String title,
        String slug,
        TopicCategory category,
        String summary,
        String content,
        String funFact,
        String sourceUrl,
        int readingMinutes
    ) {

        if (topicRepository.existsBySlug(slug)) {
            return;
        }

        KnowledgeTopic topic = new KnowledgeTopic();

        topic.setTitle(title);
        topic.setSlug(slug);
        topic.setCategory(category);
        topic.setSummary(summary);
        topic.setContent(content);
        topic.setFunFact(funFact);
        topic.setSourceUrl(sourceUrl);
        topic.setReadingMinutes(readingMinutes);
        topic.setActive(true);

        topicRepository.save(topic);
    }

    private void connect(
        String firstSlug,
        String secondSlug,
        String relationship
    ) {

        KnowledgeTopic first = topicRepository
            .findBySlugAndActiveTrue(firstSlug)
            .orElse(null);

        KnowledgeTopic second = topicRepository
            .findBySlugAndActiveTrue(secondSlug)
            .orElse(null);

        if (first == null || second == null) {
            return;
        }

        if (first.getId().equals(second.getId())) {
            return;
        }

        // Store connections in consistent ID order.

        KnowledgeTopic source =
            first.getId() < second.getId()
                ? first : second;

        KnowledgeTopic target =
            first.getId() < second.getId()
                ? second : first;

        boolean exists = connectionRepository
            .existsBySourceTopicIdAndTargetTopicId(
                source.getId(),
                target.getId()
            );

        if (exists) {
            return;
        }

        TopicConnection connection =
            new TopicConnection();

        connection.setSourceTopic(source);

        connection.setTargetTopic(target);

        connection.setRelationship(relationship);

        connectionRepository.save(connection);
    }
}