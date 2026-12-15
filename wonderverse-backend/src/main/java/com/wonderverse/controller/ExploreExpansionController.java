package com.wonderverse.controller;

import java.security.Principal;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.wonderverse.service.ExploreExpansionService;
import com.wonderverse.dto.ExploreExpansionDto.*;

@RestController
@RequestMapping("/api/explore")
public class ExploreExpansionController {

    private final ExploreExpansionService service;

    public ExploreExpansionController(
        ExploreExpansionService service
    ) {
        this.service = service;
    }

    @GetMapping("/destinations")
    public List<DestinationResponse> getDestinations(

        Principal principal,

        @RequestParam(required = false)
        String countryCode,

        @RequestParam(required = false)
        String category,

        @RequestParam(required = false)
        String keyword

    ) {

        return service.getDestinations(
            principal.getName(),
            countryCode,
            category,
            keyword
        );
    }

    @GetMapping("/destinations/{id}")
    public DestinationResponse getDestination(
        Principal principal,
        @PathVariable Long id
    ) {

        return service.getDestination(
            principal.getName(),
            id
        );
    }

    @GetMapping("/favorites")
    public List<DestinationResponse> getFavorites(
        Principal principal
    ) {

        return service.getFavorites(principal.getName());
    }

    @PutMapping("/favorites/{id}")
    public FavoriteResponse saveFavorite(
        Principal principal,
        @PathVariable Long id
    ) {

        return service.saveFavorite(
            principal.getName(),
            id
        );
    }

    @DeleteMapping("/favorites/{id}")
    public FavoriteResponse removeFavorite(
        Principal principal,
        @PathVariable Long id
    ) {

        return service.removeFavorite(
            principal.getName(),
            id
        );
    }

    @GetMapping("/favorites/count")
    public Map<String, Long> getFavoriteCount(
        Principal principal
    ) {

        return Map.of(
            "count",
            service.getFavoriteCount(principal.getName())
        );
    }

    @GetMapping("/stories")
    public List<StoryResponse> getStories(

        @RequestParam(required = false)
        String countryCode,

        @RequestParam(required = false)
        String keyword

    ) {

        return service.getStories(countryCode, keyword);
    }

    @GetMapping("/stories/{id}")
    public StoryResponse getStory(@PathVariable Long id) {

        return service.getStory(id);
    }

    @GetMapping("/stats")
    public ExploreStats getStats(Principal principal) {

        return service.getStats(principal.getName());
    }
}