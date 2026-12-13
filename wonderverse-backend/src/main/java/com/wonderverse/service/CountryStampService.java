package com.wonderverse.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.CountryStampResponse;
import com.wonderverse.entity.Country;
import com.wonderverse.entity.CountryStamp;
import com.wonderverse.entity.CulturalExperience;
import com.wonderverse.entity.CulturalProgress;
import com.wonderverse.entity.User;
import com.wonderverse.enums.CulturalExperienceType;
import com.wonderverse.repository.CountryRepository;
import com.wonderverse.repository.CountryStampRepository;
import com.wonderverse.repository.CulturalExperienceRepository;
import com.wonderverse.repository.CulturalProgressRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class CountryStampService {

    private static final int STAMP_XP = 50;

    private final UserRepository userRepository;

    private final CountryRepository countryRepository;

    private final CountryStampRepository stampRepository;

    private final CulturalExperienceRepository experienceRepository;

    private final CulturalProgressRepository progressRepository;

    private final EntityManager entityManager;

    public CountryStampService(
        UserRepository userRepository,
        CountryRepository countryRepository,
        CountryStampRepository stampRepository,
        CulturalExperienceRepository experienceRepository,
        CulturalProgressRepository progressRepository,
        EntityManager entityManager
    ) {
        this.userRepository = userRepository;
        this.countryRepository = countryRepository;
        this.stampRepository = stampRepository;
        this.experienceRepository = experienceRepository;
        this.progressRepository = progressRepository;
        this.entityManager = entityManager;
    }

    // Get all country stamps and their current status

    @Transactional(readOnly = true)
    public List<CountryStampResponse> getPassport(
        String email
    ) {
        User user = findUser(email);

        Map<Long, CountryStamp> collected = new HashMap<>();

        for (CountryStamp stamp :
                stampRepository
                    .findByUserIdOrderByCollectedAtDesc(user.getId())) {

            collected.put(
                stamp.getCountry().getId(),
                stamp
            );
        }

        return countryRepository.findAll()

            .stream()

            .sorted((first, second) ->
                first.getName().compareToIgnoreCase(
                    second.getName()
                )
            )

            .map(country ->
                buildResponse(
                    user,
                    country,
                    collected.get(country.getId())
                )
            )

            .toList();
    }

    // Get a particular country's stamp status

    @Transactional(readOnly = true)
    public CountryStampResponse getStampStatus(
        String countryCode,
        String email
    ) {
        User user = findUser(email);

        Country country = findCountry(countryCode);

        CountryStamp stamp = stampRepository
            .findByUserIdAndCountryId(
                user.getId(),
                country.getId()
            )
            .orElse(null);

        return buildResponse(user, country, stamp);
    }

    // Collect a country stamp and award XP

    @Transactional
    public CountryStampResponse collectStamp(
        String countryCode,
        String email
    ) {
        User currentUser = findUser(email);

        // Lock the user row before modifying XP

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

        // Refresh XP after acquiring the database lock

        entityManager.refresh(
            user,
            LockModeType.PESSIMISTIC_WRITE
        );

        Country country = findCountry(countryCode);

        CountryStamp existing = stampRepository
            .findByUserIdAndCountryId(
                user.getId(),
                country.getId()
            )
            .orElse(null);

        // Idempotent: return existing stamp without extra XP

        if (existing != null) {
            return buildResponse(
                user,
                country,
                existing
            );
        }

        CountryStampResponse status =
            buildResponse(user, country, null);

        if (!status.eligible()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Complete all three cultural experiences first"
            );
        }

        CountryStamp stamp = new CountryStamp();

        stamp.setUser(user);

        stamp.setCountry(country);

        stamp.setXpReward(STAMP_XP);

        CountryStamp saved =
            stampRepository.saveAndFlush(stamp);

        // Add XP to the existing user account

        user.setXp(user.getXp() + STAMP_XP);

        userRepository.saveAndFlush(user);

        return buildResponse(user, country, saved);
    }

    // Calculate country stamp eligibility

    private CountryStampResponse buildResponse(
        User user,
        Country country,
        CountryStamp stamp
    ) {

        List<CulturalExperience> experiences =
            experienceRepository
                .findByCountryCountryCodeIgnoreCaseOrderByIdAsc(
                    country.getCountryCode()
                );

        List<CulturalProgress> progress =
            progressRepository
                .findByUserIdAndExperienceCountryId(
                    user.getId(),
                    country.getId()
                );

        Set<CulturalExperienceType> completedTypes =
            progress.stream()

                .map(item ->
                    item.getExperience().getType()
                )

                .collect(Collectors.toSet());

        Set<CulturalExperienceType> requiredTypes =
            Set.of(
                CulturalExperienceType.LOCAL_EYES,
                CulturalExperienceType.PARALLEL_DAY,
                CulturalExperienceType.CULTURAL_ACTIVITY
            );

        boolean eligible =
            stamp == null

            && experiences.size() == requiredTypes.size()

            && completedTypes.containsAll(requiredTypes);

        return new CountryStampResponse(

            country.getCountryCode(),

            country.getName(),

            completedTypes.size(),

            experiences.size(),

            eligible,

            stamp != null,

            stamp == null
                ? STAMP_XP
                : stamp.getXpReward(),

            stamp == null
                ? null
                : stamp.getCollectedAt()
        );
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

    private Country findCountry(String countryCode) {

        return countryRepository
            .findByCountryCodeIgnoreCase(countryCode)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Country not found"
                )
            );
    }
}