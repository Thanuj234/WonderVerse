package com.wonderverse.dto;

public final class ExploreExpansionDto {

    private ExploreExpansionDto() {
    }

    public record DestinationResponse(

        Long id,
        String name,
        String countryName,
        String countryCode,
        String continent,
        String category,
        String location,
        String description,
        String imageUrl,
        String bestTimeToVisit,
        String thingsToDo,
        String funFact,
        boolean favorite

    ) {}

    public record StoryResponse(

        Long id,
        String countryName,
        String countryCode,
        String title,
        String category,
        String summary,
        String content,
        String imageUrl,
        int readingMinutes

    ) {}

    public record FavoriteResponse(

        Long destinationId,
        boolean favorite,
        long totalFavorites

    ) {}

    public record ExploreStats(

        long countries,
        long destinations,
        long continents,
        long stories,
        long favorites

    ) {}
}