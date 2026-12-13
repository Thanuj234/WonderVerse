package com.wonderverse.dto;

import com.wonderverse.entity.Country;

public record CountryResponse(

    Long id,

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

    String imageUrl

) {

    public static CountryResponse fromCountry(
            Country country) {

        return new CountryResponse(

            country.getId(),

            country.getName(),

            country.getCountryCode(),

            country.getCapital(),

            country.getContinent(),

            country.getLanguage(),

            country.getTagline(),

            country.getDescription(),

            country.getCulture(),

            country.getFood(),

            country.getLandmarks(),

            country.getTraditions(),

            country.getFunFact(),

            country.getImageUrl()
        );
    }
}