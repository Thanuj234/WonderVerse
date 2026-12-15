package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.*;
import com.wonderverse.enums.*;
import com.wonderverse.repository.*;

import static com.wonderverse.enums.DestinationCategory.*;

@Component
@Order(50)
public class ExploreExpansionSeeder
        implements CommandLineRunner {

    private final CountryRepository countries;
    private final DestinationRepository destinations;
    private final CulturalStoryRepository stories;
    private final CulturalExperienceRepository experiences;

    public ExploreExpansionSeeder(
        CountryRepository countries,
        DestinationRepository destinations,
        CulturalStoryRepository stories,
        CulturalExperienceRepository experiences
    ) {
        this.countries = countries;
        this.destinations = destinations;
        this.stories = stories;
        this.experiences = experiences;
    }

    @Override
    public void run(String... args) {

        seedCountries();
        seedDestinations();
        seedStories();
        seedExperiences();

        System.out.println(
            "WonderVerse Explore expansion initialized."
        );
    }

    private void seedCountries() {

        country("CN", "China", "Beijing", "Asia",
            "Mandarin Chinese and regional languages",
            "Ancient discoveries and modern cities",
            "China contains diverse landscapes and long histories of civilization.",
            "Calligraphy, regional arts and traditional crafts.",
            "Dumplings, noodles and regional cuisines.",
            "Great Wall, Forbidden City, Zhangjiajie.",
            "Spring Festival and Mid-Autumn Festival.",
            "Papermaking originated in ancient China.");

        country("TH", "Thailand", "Bangkok", "Asia",
            "Thai", "Temples and tropical wonders",
            "Thailand features tropical coastlines, historic cities and mountain regions.",
            "Temple architecture, traditional dance and crafts.",
            "Pad Thai, tom yum and mango sticky rice.",
            "Grand Palace, Ayutthaya and Krabi.",
            "Songkran and Loy Krathong.",
            "Songkran celebrates the traditional Thai New Year.");

        country("ID", "Indonesia", "Jakarta", "Asia",
            "Indonesian and regional languages",
            "An archipelago of endless discovery",
            "Indonesia spans thousands of islands with diverse communities.",
            "Batik, gamelan and regional traditions.",
            "Nasi goreng, satay and rendang.",
            "Borobudur, Bali and Komodo National Park.",
            "Regional festivals and community ceremonies.",
            "Indonesia has hundreds of regional languages.");

        country("CH", "Switzerland", "Bern", "Europe",
            "German, French, Italian and Romansh",
            "Alpine landscapes and peaceful villages",
            "Switzerland is known for mountains, lakes and historic towns.",
            "Regional crafts, music and multilingual communities.",
            "Fondue, raclette and chocolate.",
            "Matterhorn, Lauterbrunnen and Lake Geneva.",
            "Alpine festivals and regional celebrations.",
            "Bern serves as Switzerland's federal city.");

        country("GR", "Greece", "Athens", "Europe",
            "Greek", "Where mythology meets the sea",
            "Greece combines ancient archaeological sites and Mediterranean islands.",
            "Philosophy, theatre, music and regional traditions.",
            "Moussaka, souvlaki and Greek salads.",
            "Acropolis, Santorini and Meteora.",
            "Local festivals and traditional dances.",
            "Ancient Athens influenced the development of democracy.");

        country("ES", "Spain", "Madrid", "Europe",
            "Spanish and regional languages",
            "Art, architecture and lively traditions",
            "Spain features historic cities and diverse regional landscapes.",
            "Flamenco, regional arts and architecture.",
            "Paella, tapas and tortilla.",
            "Alhambra, Sagrada Familia and Seville.",
            "Las Fallas and regional festivals.",
            "Spain has several distinct regional languages.");

        country("US", "United States", "Washington, DC",
            "North America", "English and many community languages",
            "From vibrant cities to vast wilderness",
            "The United States contains diverse communities and natural landscapes.",
            "Music, cinema and multicultural traditions.",
            "Regional barbecue and diverse immigrant cuisines.",
            "Grand Canyon, Yellowstone and New York.",
            "Thanksgiving and community celebrations.",
            "Yellowstone became a national park in 1872.");

        country("CA", "Canada", "Ottawa", "North America",
            "English and French",
            "Lakes, forests and northern skies",
            "Canada stretches from Atlantic to Pacific and Arctic regions.",
            "Indigenous cultures and diverse regional communities.",
            "Poutine, maple syrup and regional dishes.",
            "Banff, Niagara Falls and Quebec City.",
            "Winter festivals and regional celebrations.",
            "Canada has an extensive freshwater lake system.");

        country("MX", "Mexico", "Mexico City", "North America",
            "Spanish and Indigenous languages",
            "Ancient heritage and colorful traditions",
            "Mexico combines archaeological sites, mountains and coastlines.",
            "Regional crafts, music and Indigenous heritage.",
            "Tacos, tamales and mole.",
            "Chichen Itza, Oaxaca and Tulum.",
            "Day of the Dead and regional festivals.",
            "Maize has a long history of cultivation in Mexico.");

        country("PE", "Peru", "Lima", "South America",
            "Spanish, Quechua, Aymara and other languages",
            "Discover the heart of the Andes",
            "Peru contains Andean mountains, coastal deserts and Amazon forests.",
            "Andean weaving, music and diverse communities.",
            "Ceviche, potatoes and quinoa dishes.",
            "Machu Picchu, Cusco and Lake Titicaca.",
            "Inti Raymi and regional celebrations.",
            "The Andes are a center of potato diversity.");

        country("AR", "Argentina", "Buenos Aires", "South America",
            "Spanish", "Mountains, music and wide horizons",
            "Argentina extends from subtropical regions to Patagonia.",
            "Tango, literature and regional traditions.",
            "Empanadas, asado and mate.",
            "Patagonia, Iguazu Falls and Buenos Aires.",
            "Music festivals and community gatherings.",
            "Tango developed around the Rio de la Plata.");

        country("EG", "Egypt", "Cairo", "Africa",
            "Arabic", "Journey through ancient history",
            "Egypt features Nile landscapes, deserts and historic monuments.",
            "Ancient heritage, modern arts and regional traditions.",
            "Koshari, ful medames and taameya.",
            "Giza, Luxor and Abu Simbel.",
            "Community and seasonal celebrations.",
            "The Nile supported ancient Egyptian agriculture.");

        country("KE", "Kenya", "Nairobi", "Africa",
            "Swahili and English",
            "Wildlife and extraordinary landscapes",
            "Kenya features savannas, mountains and Indian Ocean coastlines.",
            "Diverse languages, crafts and musical traditions.",
            "Ugali, sukuma wiki and nyama choma.",
            "Maasai Mara, Mount Kenya and Lamu.",
            "Regional cultural festivals.",
            "Kenya contains part of the Great Rift Valley.");

        country("MA", "Morocco", "Rabat", "Africa",
            "Arabic and Amazigh",
            "Markets, mountains and desert journeys",
            "Morocco combines Atlantic coastlines, mountains and desert landscapes.",
            "Amazigh heritage, architecture and traditional crafts.",
            "Tagine, couscous and mint tea.",
            "Marrakech, Chefchaouen and Atlas Mountains.",
            "Regional music and craft festivals.",
            "Moroccan architecture is known for geometric tilework.");

        country("NZ", "New Zealand", "Wellington", "Oceania",
            "English, Maori and New Zealand Sign Language",
            "Landscapes shaped by nature",
            "New Zealand features mountains, lakes and volcanic regions.",
            "Maori heritage and diverse contemporary communities.",
            "Seafood, hangi and regional dishes.",
            "Milford Sound, Rotorua and Aoraki.",
            "Matariki and regional celebrations.",
            "Matariki marks the Maori New Year.");

        country("FJ", "Fiji", "Suva", "Oceania",
            "English, iTaukei and Fiji Hindi",
            "Island life and ocean discovery",
            "Fiji is a Pacific island country with coral reefs and tropical landscapes.",
            "Indigenous Fijian and Indo-Fijian traditions.",
            "Kokoda, lovo and regional curries.",
            "Mamanuca Islands, Taveuni and Sigatoka.",
            "Community festivals and cultural gatherings.",
            "Fiji comprises more than 300 islands.");
    }

    private void country(
        String code, String name, String capital,
        String continent, String language, String tagline,
        String description, String culture, String food,
        String landmarks, String traditions, String fact
    ) {

        if (countries.existsByCountryCode(code)) return;

        Country country = new Country();

        country.setCountryCode(code);
        country.setName(name);
        country.setCapital(capital);
        country.setContinent(continent);
        country.setLanguage(language);
        country.setTagline(tagline);
        country.setDescription(description);
        country.setCulture(culture);
        country.setFood(food);
        country.setLandmarks(landmarks);
        country.setTraditions(traditions);
        country.setFunFact(fact);

        country.setImageUrl(
            "/images/explore/countries/" +
            code.toLowerCase(java.util.Locale.ROOT) + ".jpg"
        );

        countries.save(country);
    }

    private void seedDestinations() {

        place("IN", "Taj Mahal", HISTORICAL, "Agra",
            "A marble mausoleum and landmark of Mughal architecture.");

        place("IN", "Living Root Bridges", HIDDEN_GEM, "Meghalaya",
            "Living bridges shaped from tree roots by local communities.");

        place("IN", "Kerala Backwaters", NATURE, "Kerala",
            "A network of lagoons, lakes and canals.");

        place("JP", "Kyoto", CULTURAL, "Kyoto",
            "Historic temples, gardens and traditional neighborhoods.");

        place("JP", "Mount Fuji", MOUNTAIN, "Honshu",
            "An iconic volcanic mountain with cultural significance.");

        place("JP", "Arashiyama", NATURE, "Kyoto",
            "A scenic district known for bamboo groves and riverside walks.");

        place("IT", "Colosseum", HISTORICAL, "Rome",
            "An ancient Roman amphitheatre.");

        place("IT", "Venice", CITY, "Veneto",
            "A historic city built across islands and canals.");

        place("IT", "Amalfi Coast", BEACH, "Campania",
            "Cliffside towns along the Mediterranean coastline.");

        place("BR", "Rio de Janeiro", CITY, "Rio de Janeiro",
            "A coastal city surrounded by mountains and beaches.");

        place("BR", "Iguazu Falls", NATURE, "Parana",
            "A spectacular waterfall system shared with Argentina.");

        place("BR", "Pantanal", WILDLIFE, "Western Brazil",
            "A vast tropical wetland rich in wildlife.");

        place("KR", "Gyeongbokgung Palace", HISTORICAL, "Seoul",
            "A royal palace from the Joseon dynasty.");

        place("KR", "Jeju Island", NATURE, "Jeju",
            "A volcanic island with coastal and mountain landscapes.");

        place("KR", "Busan", BEACH, "Busan",
            "A coastal city with beaches and seafood markets.");

        place("NO", "Lofoten Islands", NATURE, "Nordland",
            "Arctic islands with dramatic peaks and fishing villages.");

        place("NO", "Geirangerfjord", NATURE, "Western Norway",
            "A deep fjord surrounded by steep mountain slopes.");

        place("NO", "Bergen", CULTURAL, "Vestland",
            "A historic harbor city with colorful wooden buildings.");

        place("FR", "Eiffel Tower", HISTORICAL, "Paris",
            "An iron tower built for the 1889 World's Fair.");

        place("FR", "Mont Saint-Michel", HISTORICAL, "Normandy",
            "A tidal island crowned by a historic abbey.");

        place("FR", "Chamonix", MOUNTAIN, "French Alps",
            "An Alpine town near Mont Blanc.");

        place("AU", "Great Barrier Reef", NATURE, "Queensland",
            "An extensive coral reef ecosystem.");

        place("AU", "Sydney Opera House", CULTURAL, "Sydney",
            "A landmark performing arts building.");

        place("AU", "Blue Mountains", MOUNTAIN, "New South Wales",
            "Forested valleys, cliffs and sandstone formations.");

        place("CN", "Great Wall", HISTORICAL, "Northern China",
            "A series of historic defensive fortifications.");

        place("CN", "Forbidden City", HISTORICAL, "Beijing",
            "A former imperial palace complex.");

        place("CN", "Zhangjiajie", NATURE, "Hunan",
            "A landscape of dramatic sandstone pillars.");

        place("TH", "Grand Palace", CULTURAL, "Bangkok",
            "A historic royal complex with elaborate architecture.");

        place("TH", "Ayutthaya", HISTORICAL, "Central Thailand",
            "Ruins of a former capital of the Siamese kingdom.");

        place("TH", "Railay Beach", BEACH, "Krabi",
            "A coastal landscape framed by limestone cliffs.");

        place("ID", "Borobudur", HISTORICAL, "Central Java",
            "A monumental Buddhist temple complex.");

        place("ID", "Ubud", CULTURAL, "Bali",
            "A town associated with arts and rice terraces.");

        place("ID", "Komodo National Park", WILDLIFE, "East Nusa Tenggara",
            "Protected islands inhabited by Komodo dragons.");

        place("CH", "Matterhorn", MOUNTAIN, "Valais",
            "A distinctive pyramidal Alpine mountain.");

        place("CH", "Lauterbrunnen", NATURE, "Bernese Oberland",
            "A glacial valley with waterfalls and steep cliffs.");

        place("CH", "Lake Geneva", NATURE, "Western Switzerland",
            "A large Alpine lake shared with France.");

        place("GR", "Acropolis", HISTORICAL, "Athens",
            "An ancient citadel overlooking Athens.");

        place("GR", "Santorini", BEACH, "Cyclades",
            "A volcanic island known for its cliffside settlements.");

        place("GR", "Meteora", CULTURAL, "Thessaly",
            "Historic monasteries built atop rock formations.");

        place("ES", "Alhambra", HISTORICAL, "Granada",
            "A palace and fortress complex with intricate decoration.");

        place("ES", "Sagrada Familia", CULTURAL, "Barcelona",
            "A basilica associated with architect Antoni Gaudi.");

        place("ES", "Seville", CITY, "Andalusia",
            "A city rich in architecture and regional traditions.");

        place("US", "Grand Canyon", NATURE, "Arizona",
            "A vast canyon carved by the Colorado River.");

        place("US", "Yellowstone", WILDLIFE, "Western United States",
            "A national park known for geothermal features and wildlife.");

        place("US", "New York City", CITY, "New York",
            "A major center of culture, architecture and commerce.");

        place("CA", "Banff National Park", MOUNTAIN, "Alberta",
            "Rocky Mountain peaks and glacial lakes.");

        place("CA", "Niagara Falls", NATURE, "Ontario",
            "A waterfall system on the Canada-US border.");

        place("CA", "Quebec City", CULTURAL, "Quebec",
            "A historic city with a fortified old town.");

        place("MX", "Chichen Itza", HISTORICAL, "Yucatan",
            "An archaeological site of the Maya civilization.");

        place("MX", "Oaxaca", CULTURAL, "Oaxaca",
            "A city known for regional cuisine and traditional crafts.");

        place("MX", "Tulum", BEACH, "Quintana Roo",
            "Coastal Maya ruins overlooking the Caribbean.");

        place("PE", "Machu Picchu", HISTORICAL, "Cusco Region",
            "An Inca archaeological site in the Andes.");

        place("PE", "Cusco", CULTURAL, "Cusco",
            "A historic city with Inca and colonial architecture.");

        place("PE", "Lake Titicaca", NATURE, "Puno",
            "A high-altitude lake shared with Bolivia.");

        place("AR", "Los Glaciares National Park", NATURE, "Patagonia",
            "Glaciers and mountain landscapes in southern Argentina.");

        place("AR", "Buenos Aires", CITY, "Buenos Aires",
            "A city associated with tango and diverse architecture.");

        place("AR", "Iguazu National Park", WILDLIFE, "Misiones",
            "Subtropical forest surrounding the Iguazu waterfall system.");

        place("EG", "Pyramids of Giza", HISTORICAL, "Giza",
            "Monumental tombs constructed in ancient Egypt.");

        place("EG", "Luxor", CULTURAL, "Upper Egypt",
            "A city surrounded by ancient temples and archaeological sites.");

        place("EG", "Abu Simbel", HISTORICAL, "Aswan Governorate",
            "Rock-cut temples associated with Ramesses II.");

        place("KE", "Maasai Mara", WILDLIFE, "Narok",
            "A savanna reserve known for diverse wildlife.");

        place("KE", "Mount Kenya", MOUNTAIN, "Central Kenya",
            "A high mountain with varied ecological zones.");

        place("KE", "Lamu Old Town", CULTURAL, "Lamu",
            "A historic Swahili settlement.");

        place("MA", "Chefchaouen", HIDDEN_GEM, "Rif Mountains",
            "A mountain town known for blue-painted streets.");

        place("MA", "Marrakech", CULTURAL, "Marrakesh-Safi",
            "A historic city with markets and traditional architecture.");

        place("MA", "Atlas Mountains", MOUNTAIN, "Morocco",
            "A mountain region with diverse landscapes and communities.");

        place("NZ", "Milford Sound", NATURE, "Fiordland",
            "A dramatic fiord with waterfalls and mountain slopes.");

        place("NZ", "Rotorua", CULTURAL, "North Island",
            "A region known for geothermal landscapes and Maori heritage.");

        place("NZ", "Aoraki Mount Cook", MOUNTAIN, "South Island",
            "New Zealand's highest mountain.");

        place("FJ", "Mamanuca Islands", BEACH, "Western Fiji",
            "Tropical islands surrounded by coral reefs.");

        place("FJ", "Taveuni", NATURE, "Northern Fiji",
            "A lush island with forests and waterfalls.");

        place("FJ", "Sigatoka Sand Dunes", HISTORICAL, "Viti Levu",
            "Coastal dunes with archaeological significance.");
    }

    private void place(
        String code,
        String name,
        DestinationCategory category,
        String location,
        String description
    ) {

        Country country = countries
            .findByCountryCodeIgnoreCase(code)
            .orElseThrow();

        if (destinations.existsByCountryIdAndName(
            country.getId(), name
        )) return;

        Destination destination = new Destination();

        destination.setCountry(country);
        destination.setName(name);
        destination.setCategory(category);
        destination.setLocation(location);
        destination.setDescription(description);

        String slug = name
            .toLowerCase(java.util.Locale.ROOT)
            .replaceAll("[^a-z0-9]+", "-");

        destination.setImageUrl(
            "/images/explore/destinations/" + slug + ".jpg"
        );

        destination.setBestTimeToVisit(
            "Check seasonal conditions and local visitor guidance."
        );

        destination.setThingsToDo(
            "Explore the history and landscape, learn about local " +
            "communities and discover responsible ways to visit."
        );

        destination.setFunFact(null);

        destinations.save(destination);
    }

    private void seedStories() {

        for (Country country : countries.findAll()) {

            String title =
                "Discover the culture of " + country.getName();

            if (stories.existsByCountryIdAndTitle(
                country.getId(), title
            )) continue;

            CulturalStory story = new CulturalStory();

            story.setCountry(country);
            story.setTitle(title);
            story.setCategory("Culture & Heritage");
            story.setSummary(country.getTagline());

            story.setContent(
                country.getDescription() + "\n\n" +
                "Culture and heritage\n" +
                country.getCulture() + "\n\n" +
                "Food and flavors\n" +
                country.getFood() + "\n\n" +
                "Traditions\n" +
                country.getTraditions() + "\n\n" +
                "Did you know?\n" +
                country.getFunFact()
            );

            story.setImageUrl(country.getImageUrl());
            story.setReadingMinutes(2);

            stories.save(story);
        }
    }

    private void seedExperiences() {

        java.util.Set<String> originalCountries =
            java.util.Set.of(
                "IN", "JP", "IT", "BR",
                "KR", "NO", "FR", "AU"
            );

        for (Country country : countries.findAll()) {

            if (originalCountries.contains(
                country.getCountryCode()
            )) continue;

            experience(
                country,
                CulturalExperienceType.LOCAL_EYES,
                "Through local eyes: " + country.getName(),
                country.getCulture() +
                "\nDiscover how traditions vary between communities.",
                5
            );

            experience(
                country,
                CulturalExperienceType.PARALLEL_DAY,
                "Imagine a day in " + country.getName(),
                "Morning: Research a local breakfast.\n" +
                "Afternoon: Explore a landmark virtually.\n" +
                "Evening: Discover a regional tradition.\n" +
                "Reflect on similarities with your own daily life.",
                10
            );

            experience(
                country,
                CulturalExperienceType.CULTURAL_ACTIVITY,
                "Create a cultural postcard",
                "Choose a landmark in " + country.getName() +
                ". Research its history, draw a postcard and " +
                "write three things you learned.",
                15
            );
        }
    }

    private void experience(
        Country country,
        CulturalExperienceType type,
        String title,
        String content,
        int duration
    ) {

        if (experiences.existsByCountryIdAndType(
            country.getId(), type
        )) return;

        CulturalExperience experience =
            new CulturalExperience();

        experience.setCountry(country);
        experience.setType(type);
        experience.setTitle(title);
        experience.setDescription(
            "Discover " + country.getName() +
            " through a cultural learning activity."
        );
        experience.setContent(content);
        experience.setDurationMinutes(duration);

        experiences.save(experience);
    }
}