package com.wonderverse.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.wonderverse.entity.Country;
import com.wonderverse.repository.CountryRepository;

@Component
public class CountryDataInitializer
        implements CommandLineRunner {

    private final CountryRepository countryRepository;

    public CountryDataInitializer(
            CountryRepository countryRepository) {

        this.countryRepository = countryRepository;
    }

    @Override
    public void run(String... args) {

        // INDIA

        addCountry(

            "India",
            "IN",
            "New Delhi",
            "Asia",
            "Hindi, English and many regional languages",

            "A land of vibrant traditions",

            "India is known for its diverse landscapes, "
            + "languages, history and cultural heritage.",

            "Indian culture includes many regional "
            + "traditions, classical arts, music, dance "
            + "and community celebrations.",

            "Biryani, dosa, samosa, dal, roti and "
            + "many regional cuisines.",

            "Taj Mahal, Jaipur, Hampi, Kerala "
            + "backwaters and the Himalayas.",

            "Diwali, Holi, Pongal, Onam and many "
            + "other regional festivals.",

            "India is home to an extraordinary "
            + "diversity of languages and cuisines.",

            "https://images.unsplash.com/photo-1564507592333-c60657eea523"
        );

        // JAPAN

        addCountry(

            "Japan",
            "JP",
            "Tokyo",
            "Asia",
            "Japanese",

            "Where tradition meets tomorrow",

            "Japan combines historic temples, modern "
            + "cities, mountains and island landscapes.",

            "Japanese cultural practices include "
            + "tea ceremonies, calligraphy, traditional "
            + "arts and seasonal celebrations.",

            "Sushi, ramen, tempura, udon and mochi.",

            "Mount Fuji, Kyoto temples, Tokyo "
            + "and Osaka Castle.",

            "Hanami, traditional tea ceremonies "
            + "and summer festivals.",

            "Japan's Shinkansen began operating in 1964.",

            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
        );

        // ITALY

        addCountry(

            "Italy",
            "IT",
            "Rome",
            "Europe",
            "Italian",

            "Art, history and timeless flavors",

            "Italy is celebrated for its historic "
            + "cities, architecture, art and landscapes.",

            "Italian culture has influenced art, "
            + "music, architecture, fashion and cuisine.",

            "Pizza, pasta, risotto, gelato and tiramisu.",

            "Colosseum, Venice, Florence, "
            + "Pompeii and the Leaning Tower of Pisa.",

            "Regional festivals, family gatherings "
            + "and local culinary traditions.",

            "The Renaissance developed in Italian "
            + "cities before spreading across Europe.",

            "https://images.unsplash.com/photo-1552832230-c0197dd311b5"
        );

        // BRAZIL

        addCountry(

            "Brazil",
            "BR",
            "Brasilia",
            "South America",
            "Portuguese",

            "Rhythm, nature and celebration",

            "Brazil is home to tropical forests, "
            + "coastal cities and diverse communities.",

            "Brazilian culture reflects Indigenous, "
            + "African, European and other influences.",

            "Feijoada, pão de queijo, brigadeiro "
            + "and regional dishes.",

            "Amazon rainforest, Rio de Janeiro, "
            + "Iguazu Falls and Sugarloaf Mountain.",

            "Carnival, Festa Junina, samba "
            + "and regional celebrations.",

            "Brazil is the largest country "
            + "in South America by area.",

            "https://images.unsplash.com/photo-1483729558449-99ef09a8c325"
        );

        // SOUTH KOREA

        addCountry(

            "South Korea",
            "KR",
            "Seoul",
            "Asia",
            "Korean",

            "Ancient heritage, modern creativity",

            "South Korea combines historic palaces, "
            + "mountain landscapes and modern cities.",

            "Korean culture includes traditional arts, "
            + "music, literature and contemporary "
            + "entertainment.",

            "Kimchi, bibimbap, tteokbokki "
            + "and Korean barbecue.",

            "Gyeongbokgung Palace, Jeju Island, "
            + "N Seoul Tower and Busan.",

            "Chuseok, Seollal and traditional "
            + "hanbok clothing.",

            "Hangul, the Korean writing system, "
            + "was introduced in the 15th century.",

            "https://images.unsplash.com/photo-1538485399081-7191377e8241"
        );

        // NORWAY

        addCountry(

            "Norway",
            "NO",
            "Oslo",
            "Europe",
            "Norwegian and Sami languages",

            "Nature and northern wonders",

            "Norway is known for its fjords, "
            + "mountains, coastal communities "
            + "and Arctic landscapes.",

            "Outdoor recreation, maritime history "
            + "and regional traditions are important "
            + "parts of Norwegian culture.",

            "Seafood, brunost, waffles "
            + "and traditional stews.",

            "Geirangerfjord, Lofoten Islands, "
            + "Tromso and Bergen.",

            "Constitution Day celebrations "
            + "and outdoor living traditions.",

            "Parts of northern Norway experience "
            + "the midnight sun during summer.",

            "https://images.unsplash.com/photo-1511497584788-876760111969"
        );

        // FRANCE

        addCountry(

            "France",
            "FR",
            "Paris",
            "Europe",
            "French",

            "Creativity, elegance and heritage",

            "France features historic cities, "
            + "mountains, coastal regions "
            + "and diverse countryside.",

            "French culture has a rich history "
            + "of literature, art, cinema, "
            + "architecture and gastronomy.",

            "Croissants, baguettes, crepes, "
            + "ratatouille and regional cheeses.",

            "Eiffel Tower, Louvre Museum, "
            + "Mont Saint-Michel and the French Alps.",

            "Bastille Day, regional markets "
            + "and culinary festivals.",

            "The Louvre was originally built "
            + "as a medieval fortress.",

            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
        );

        // AUSTRALIA

        addCountry(

            "Australia",
            "AU",
            "Canberra",
            "Oceania",
            "English and many community languages",

            "Wild landscapes and ocean adventures",

            "Australia is known for its unique "
            + "wildlife, coastal cities, deserts "
            + "and coral reefs.",

            "Australian culture includes diverse "
            + "communities and the living cultures "
            + "of Aboriginal and Torres Strait "
            + "Islander peoples.",

            "Meat pies, lamingtons, seafood "
            + "and multicultural cuisines.",

            "Sydney Opera House, Great Barrier Reef, "
            + "Uluru and the Blue Mountains.",

            "Community festivals, sporting events "
            + "and diverse cultural celebrations.",

            "Australia is home to the "
            + "Great Barrier Reef ecosystem.",

            "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9"
        );

        System.out.println(
            "WonderVerse Explore World countries initialized."
        );
    }

    private void addCountry(

            String name,
            String countryCode,
            String capital,
            String continent,
            String language,
            String tagline,
            String description,
            String culture,
            String food,
            String landmarks,
            String traditions,
            String funFact,
            String imageUrl) {

        if (countryRepository.existsByCountryCode(
                countryCode)) {

            return;
        }

        Country country = new Country();

        country.setName(name);

        country.setCountryCode(countryCode);

        country.setCapital(capital);

        country.setContinent(continent);

        country.setLanguage(language);

        country.setTagline(tagline);

        country.setDescription(description);

        country.setCulture(culture);

        country.setFood(food);

        country.setLandmarks(landmarks);

        country.setTraditions(traditions);

        country.setFunFact(funFact);

        country.setImageUrl(imageUrl);

        countryRepository.save(country);
    }
}