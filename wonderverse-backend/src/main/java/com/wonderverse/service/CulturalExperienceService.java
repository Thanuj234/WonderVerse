package com.wonderverse.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.CulturalExperienceResponse;
import com.wonderverse.entity.Country;
import com.wonderverse.entity.CulturalExperience;
import com.wonderverse.entity.CulturalProgress;
import com.wonderverse.entity.User;
import com.wonderverse.enums.CulturalExperienceType;
import com.wonderverse.repository.CountryRepository;
import com.wonderverse.repository.CulturalExperienceRepository;
import com.wonderverse.repository.CulturalProgressRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class CulturalExperienceService {

    private final CountryRepository countryRepository;

    private final UserRepository userRepository;

    private final CulturalExperienceRepository
        experienceRepository;

    private final CulturalProgressRepository
        progressRepository;

    private final EntityManager entityManager;

    public CulturalExperienceService(

        CountryRepository countryRepository,

        UserRepository userRepository,

        CulturalExperienceRepository experienceRepository,

        CulturalProgressRepository progressRepository,

        EntityManager entityManager

    ) {

        this.countryRepository = countryRepository;

        this.userRepository = userRepository;

        this.experienceRepository = experienceRepository;

        this.progressRepository = progressRepository;

        this.entityManager = entityManager;
    }

    // Get all cultural experiences for a country

    @Transactional(readOnly = true)
    public List<CulturalExperienceResponse> getExperiences(

        String countryCode,
        String email

    ) {

        User user = findUser(email);

        Country country = countryRepository

            .findByCountryCodeIgnoreCase(countryCode)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Country not found"
                )
            );

        List<CulturalExperience> experiences =
            experienceRepository
                .findByCountryCountryCodeIgnoreCaseOrderByIdAsc(
                    countryCode
                );

        List<CulturalProgress> progressList =
            progressRepository
                .findByUserIdAndExperienceCountryId(
                    user.getId(),
                    country.getId()
                );

        Map<Long, CulturalProgress> progressMap =
            new HashMap<>();

        for (CulturalProgress progress : progressList) {

            progressMap.put(
                progress.getExperience().getId(),
                progress
            );
        }

        return experiences.stream()

            .map(experience ->
                mapToResponse(
                    experience,
                    progressMap.get(experience.getId())
                )
            )

            .toList();
    }

    // Complete a cultural experience

    @Transactional
    public CulturalExperienceResponse completeExperience(

        Long experienceId,
        String email,
        String reflection

    ) {

        User currentUser = findUser(email);

        // Lock the user row to serialize completion requests

        User user = entityManager.find(

            User.class,

            currentUser.getId(),

            LockModeType.PESSIMISTIC_WRITE
        );

        if (user == null) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found"
            );
        }

        CulturalExperience experience =
            experienceRepository.findById(experienceId)

                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Experience not found"
                    )
                );

        // Return existing completion instead of duplicating

        CulturalProgress existing =
            progressRepository
                .findByUserIdAndExperienceId(
                    user.getId(),
                    experienceId
                )
                .orElse(null);

        if (existing != null) {

            return mapToResponse(experience, existing);
        }

        String cleanedReflection =
            reflection == null ? "" : reflection.trim();

        if (cleanedReflection.length() > 1000) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Reflection cannot exceed 1000 characters"
            );
        }

        if (
            experience.getType()
                == CulturalExperienceType.CULTURAL_ACTIVITY

            && cleanedReflection.length() < 10
        ) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Write a reflection of at least 10 characters"
            );
        }

        CulturalProgress progress =
            new CulturalProgress();

        progress.setUser(user);

        progress.setExperience(experience);

        progress.setReflection(cleanedReflection);

        CulturalProgress saved =
            progressRepository.saveAndFlush(progress);

        return mapToResponse(experience, saved);
    }

    private User findUser(String email) {

        return userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    private CulturalExperienceResponse mapToResponse(

        CulturalExperience experience,

        CulturalProgress progress

    ) {

        return new CulturalExperienceResponse(

            experience.getId(),

            experience.getCountry().getCountryCode(),

            experience.getType(),

            experience.getTitle(),

            experience.getDescription(),

            experience.getContent(),

            experience.getDurationMinutes(),

            progress != null,

            progress == null
                ? null
                : progress.getReflection(),

            progress == null
                ? null
                : progress.getCompletedAt()
        );
    }
}