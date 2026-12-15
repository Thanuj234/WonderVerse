package com.wonderverse.service;

import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.entity.*;
import com.wonderverse.repository.*;
import com.wonderverse.dto.ExploreExpansionDto.*;

@Service
@Transactional(readOnly = true)
public class ExploreExpansionService {

    private final DestinationRepository destinationRepository;

    private final FavoritePlaceRepository favoriteRepository;

    private final CulturalStoryRepository storyRepository;

    private final CountryRepository countryRepository;

    private final UserRepository userRepository;

    public ExploreExpansionService(
        DestinationRepository destinationRepository,
        FavoritePlaceRepository favoriteRepository,
        CulturalStoryRepository storyRepository,
        CountryRepository countryRepository,
        UserRepository userRepository
    ) {

        this.destinationRepository = destinationRepository;
        this.favoriteRepository = favoriteRepository;
        this.storyRepository = storyRepository;
        this.countryRepository = countryRepository;
        this.userRepository = userRepository;
    }

    private User getUser(String email) {

        return userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User not found"
                )
            );
    }

    private Destination findDestination(Long id) {

        return destinationRepository.findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Destination not found"
                )
            );
    }

    private Set<Long> favoriteIds(Long userId) {

        return favoriteRepository
            .findByUserIdOrderBySavedAtDesc(userId)
            .stream()
            .map(item -> item.getDestination().getId())
            .collect(Collectors.toSet());
    }

    private boolean matches(String value, String filter) {

        return filter == null
            || filter.isBlank()
            || filter.equalsIgnoreCase("ALL")
            || filter.equalsIgnoreCase(value);
    }

    private boolean contains(String value, String keyword) {

        return value != null &&
            value.toLowerCase(Locale.ROOT)
                .contains(keyword);
    }

    public List<DestinationResponse> getDestinations(
        String email,
        String countryCode,
        String category,
        String keyword
    ) {

        User user = getUser(email);

        Set<Long> favorites = favoriteIds(user.getId());

        String search = keyword == null
            ? ""
            : keyword.trim().toLowerCase(Locale.ROOT);

        return destinationRepository
            .findAllByOrderByNameAsc()
            .stream()

            .filter(item ->
                matches(
                    item.getCountry().getCountryCode(),
                    countryCode
                )
            )

            .filter(item ->
                matches(item.getCategory().name(), category)
            )

            .filter(item ->
                search.isEmpty()
                || contains(item.getName(), search)
                || contains(item.getLocation(), search)
                || contains(item.getDescription(), search)
                || contains(
                    item.getCountry().getName(),
                    search
                )
            )

            .map(item ->
                toDestination(
                    item,
                    favorites.contains(item.getId())
                )
            )

            .toList();
    }

    public DestinationResponse getDestination(
        String email,
        Long id
    ) {

        User user = getUser(email);

        Destination destination = findDestination(id);

        return toDestination(
            destination,
            favoriteRepository
                .existsByUserIdAndDestinationId(
                    user.getId(),
                    id
                )
        );
    }

    public List<DestinationResponse> getFavorites(
        String email
    ) {

        User user = getUser(email);

        return favoriteRepository
            .findByUserIdOrderBySavedAtDesc(user.getId())
            .stream()
            .map(item ->
                toDestination(item.getDestination(), true)
            )
            .toList();
    }

    @Transactional
    public FavoriteResponse saveFavorite(
        String email,
        Long destinationId
    ) {

        User user = getUser(email);

        Destination destination =
            findDestination(destinationId);

        boolean exists = favoriteRepository
            .existsByUserIdAndDestinationId(
                user.getId(),
                destinationId
            );

        if (!exists) {

            FavoritePlace favorite = new FavoritePlace();

            favorite.setUser(user);
            favorite.setDestination(destination);

            favoriteRepository.save(favorite);
        }

        return new FavoriteResponse(
            destinationId,
            true,
            favoriteRepository.countByUserId(user.getId())
        );
    }

    @Transactional
    public FavoriteResponse removeFavorite(
        String email,
        Long destinationId
    ) {

        User user = getUser(email);

        favoriteRepository
            .deleteByUserIdAndDestinationId(
                user.getId(),
                destinationId
            );

        return new FavoriteResponse(
            destinationId,
            false,
            favoriteRepository.countByUserId(user.getId())
        );
    }

    public long getFavoriteCount(String email) {

        return favoriteRepository.countByUserId(
            getUser(email).getId()
        );
    }

    public List<StoryResponse> getStories(
        String countryCode,
        String keyword
    ) {

        String search = keyword == null
            ? ""
            : keyword.trim().toLowerCase(Locale.ROOT);

        return storyRepository
            .findAllByOrderByTitleAsc()
            .stream()

            .filter(item ->
                matches(
                    item.getCountry().getCountryCode(),
                    countryCode
                )
            )

            .filter(item ->
                search.isEmpty()
                || contains(item.getTitle(), search)
                || contains(item.getSummary(), search)
                || contains(
                    item.getCountry().getName(),
                    search
                )
            )

            .map(this::toStory)
            .toList();
    }

    public StoryResponse getStory(Long id) {

        return storyRepository.findById(id)
            .map(this::toStory)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Story not found"
                )
            );
    }

    public ExploreStats getStats(String email) {

        long continents = countryRepository.findAll()
            .stream()
            .map(Country::getContinent)
            .distinct()
            .count();

        return new ExploreStats(
            countryRepository.count(),
            destinationRepository.count(),
            continents,
            storyRepository.count(),
            getFavoriteCount(email)
        );
    }

    private DestinationResponse toDestination(
        Destination item,
        boolean favorite
    ) {

        return new DestinationResponse(
            item.getId(),
            item.getName(),
            item.getCountry().getName(),
            item.getCountry().getCountryCode(),
            item.getCountry().getContinent(),
            item.getCategory().name(),
            item.getLocation(),
            item.getDescription(),
            item.getImageUrl(),
            item.getBestTimeToVisit(),
            item.getThingsToDo(),
            item.getFunFact(),
            favorite
        );
    }

    private StoryResponse toStory(CulturalStory story) {

        return new StoryResponse(
            story.getId(),
            story.getCountry().getName(),
            story.getCountry().getCountryCode(),
            story.getTitle(),
            story.getCategory(),
            story.getSummary(),
            story.getContent(),
            story.getImageUrl(),
            story.getReadingMinutes()
        );
    }
}