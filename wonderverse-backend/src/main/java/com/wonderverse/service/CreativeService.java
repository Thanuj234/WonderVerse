package com.wonderverse.service;

import com.wonderverse.util.ImageUrlValidator;  
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.entity.*;
import com.wonderverse.enums.CreativeCategory;
import com.wonderverse.enums.WorldType;
import com.wonderverse.repository.*;
import com.wonderverse.dto.CreativeDto;

@Service
public class CreativeService {

    private final CreativePromptRepository promptRepository;
    private final CreativeCompletionRepository completionRepository;
    private final CreationRepository creationRepository;
    private final CreativeJournalRepository journalRepository;
    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final EntityManager entityManager;

    public CreativeService(
        CreativePromptRepository promptRepository,
        CreativeCompletionRepository completionRepository,
        CreationRepository creationRepository,
        CreativeJournalRepository journalRepository,
        UserRepository userRepository,
        PostRepository postRepository,
        EntityManager entityManager
    ) {
        this.promptRepository = promptRepository;
        this.completionRepository = completionRepository;
        this.creationRepository = creationRepository;
        this.journalRepository = journalRepository;
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.entityManager = entityManager;
    }

    // INITIALIZE CREATIVE PROMPTS

    @EventListener(ApplicationReadyEvent.class)
    public void initializePrompts() {

        seed(
            "Draw Your Dream Universe",
            CreativeCategory.ART,
            "Imagine a universe of your own. Sketch its landscape, planets or inhabitants.",
            20, 40
        );

        seed(
            "Express Your Mood Through Colors",
            CreativeCategory.ART,
            "Choose three colors that represent your emotions and create an abstract artwork.",
            15, 30
        );

        seed(
            "A Letter to Your Future Self",
            CreativeCategory.WRITING,
            "Write a meaningful letter to yourself five years from now.",
            15, 30
        );

        seed(
            "The 100 Word Story",
            CreativeCategory.WRITING,
            "Write a short fictional story using approximately 100 words.",
            20, 40
        );

        seed(
            "Beauty in Ordinary Things",
            CreativeCategory.PHOTOGRAPHY,
            "Photograph an ordinary object from an unusual perspective.",
            15, 30
        );

        seed(
            "Capture a Moment of Happiness",
            CreativeCategory.PHOTOGRAPHY,
            "Capture a photograph representing a meaningful or joyful moment.",
            20, 40
        );

        seed(
            "Create Your Own Rhythm",
            CreativeCategory.MUSIC,
            "Create a short rhythm using claps, taps or everyday objects.",
            10, 20
        );

        seed(
            "Write an Original Song",
            CreativeCategory.MUSIC,
            "Write a verse and chorus about an experience that matters to you.",
            25, 50
        );

        seed(
            "Design Your Personal Logo",
            CreativeCategory.DESIGN,
            "Create a logo that represents your personality and interests.",
            20, 40
        );

        seed(
            "Redesign an Everyday Object",
            CreativeCategory.DESIGN,
            "Sketch a new design for an everyday object that improves its usefulness.",
            25, 50
        );

        seed(
            "Create Something from Paper",
            CreativeCategory.DIY,
            "Use paper to create an original decorative object or craft.",
            20, 40
        );

        seed(
            "Turn Waste into Art",
            CreativeCategory.DIY,
            "Use safe recyclable materials to create something useful or decorative.",
            30, 60
        );
    }

    private void seed(
        String title,
        CreativeCategory category,
        String description,
        int duration,
        int xp
    ) {

        if (promptRepository.existsByTitle(title)) {
            return;
        }

        CreativePrompt prompt = new CreativePrompt();

        prompt.setTitle(title);
        prompt.setCategory(category);
        prompt.setDescription(description);
        prompt.setDurationMinutes(duration);
        prompt.setXpReward(xp);
        prompt.setActive(true);

        promptRepository.save(prompt);
    }

    // GET CREATIVE PROMPTS

    @Transactional(readOnly = true)
    public List<CreativeDto.Prompt> getPrompts(
        String email,
        CreativeCategory category
    ) {

        User user = findUser(email);

        Set<Long> completedIds = completionRepository
            .findByUserIdOrderByCompletedAtDesc(user.getId())
            .stream()
            .map(item -> item.getPrompt().getId())
            .collect(Collectors.toSet());

        return promptRepository
            .findByActiveTrueOrderByIdAsc()
            .stream()
            .filter(prompt ->
                category == null ||
                prompt.getCategory() == category
            )
            .map(prompt -> new CreativeDto.Prompt(
                prompt.getId(),
                prompt.getTitle(),
                prompt.getCategory(),
                prompt.getDescription(),
                prompt.getDurationMinutes(),
                prompt.getXpReward(),
                completedIds.contains(prompt.getId())
            ))
            .toList();
    }

    // COMPLETE CHALLENGE AND AWARD XP

    @Transactional
    public CreativeDto.CompletionResult completeChallenge(
        String email,
        Long promptId,
        CreativeDto.CompletionRequest request
    ) {

        // Lock the user before reading completion records.
        User user = lockUser(email);

        CreativePrompt prompt = promptRepository
            .findById(promptId)
            .filter(CreativePrompt::isActive)
            .orElseThrow(() -> notFound("Prompt not found"));

        if (completionRepository
                .findByUserIdAndPromptId(
                    user.getId(),
                    promptId
                ).isPresent()) {

            return new CreativeDto.CompletionResult(
                0,
                user.getXp(),
                true
            );
        }

        String reflection = clean(
            request.reflection(),
            10,
            2000
        );

        CreativeCompletion completion =
            new CreativeCompletion();

        completion.setUser(user);
        completion.setPrompt(prompt);
        completion.setReflection(reflection);
        completion.setXpEarned(prompt.getXpReward());

        completionRepository.save(completion);

        user.setXp(
            Math.addExact(
                user.getXp(),
                prompt.getXpReward()
            )
        );

        userRepository.save(user);

        return new CreativeDto.CompletionResult(
            prompt.getXpReward(),
            user.getXp(),
            false
        );
    }

    // COMPLETED CHALLENGES

    @Transactional(readOnly = true)
    public List<CreativeDto.Completion> getHistory(
        String email
    ) {

        User user = findUser(email);

        return completionRepository
            .findByUserIdOrderByCompletedAtDesc(user.getId())
            .stream()
            .map(item -> new CreativeDto.Completion(
                item.getId(),
                item.getPrompt().getId(),
                item.getPrompt().getTitle(),
                item.getReflection(),
                item.getXpEarned(),
                item.getCompletedAt()
            ))
            .toList();
    }

    // CREATE PERSONAL CREATION

    @Transactional
    public CreativeDto.CreationResponse createCreation(
        String email,
        CreativeDto.CreationRequest request
    ) {

        User user = findUser(email);

        Creation creation = new Creation();

        creation.setUser(user);
        creation.setPublished(false);

        applyCreationRequest(creation, request);

        return toCreation(
            creationRepository.saveAndFlush(creation),
            user.getId()
        );
    }

    // GET MY CREATIONS

    @Transactional(readOnly = true)
    public List<CreativeDto.CreationResponse> getMyCreations(
        String email
    ) {

        User user = findUser(email);

        return creationRepository
            .findByUserIdOrderByCreatedAtDesc(user.getId())
            .stream()
            .map(item -> toCreation(item, user.getId()))
            .toList();
    }

    // UPDATE CREATION

    @Transactional
    public CreativeDto.CreationResponse updateCreation(
        String email,
        Long id,
        CreativeDto.CreationRequest request
    ) {

        User user = findUser(email);

        Creation creation = findOwnedCreation(
            user.getId(),
            id
        );

        applyCreationRequest(creation, request);

        return toCreation(
            creationRepository.saveAndFlush(creation),
            user.getId()
        );
    }

    // DELETE CREATION

    @Transactional
    public void deleteCreation(
        String email,
        Long id
    ) {

        User user = findUser(email);

        Creation creation = findOwnedCreation(
            user.getId(),
            id
        );

        creationRepository.delete(creation);
    }

    // PUBLISH TO CREATIVE GALLERY

    @Transactional
    public CreativeDto.CreationResponse publishCreation(
        String email,
        Long id
    ) {

        User user = findUser(email);

        Creation creation = findOwnedCreation(
            user.getId(),
            id
        );

        if (!creation.isPublished()) {

            creation.setPublished(true);

            creation.setPublishedAt(
                LocalDateTime.now()
            );
        }

        return toCreation(
            creationRepository.saveAndFlush(creation),
            user.getId()
        );
    }

    // REMOVE FROM PUBLIC GALLERY

    @Transactional
    public CreativeDto.CreationResponse unpublishCreation(
        String email,
        Long id
    ) {

        User user = findUser(email);

        Creation creation = findOwnedCreation(
            user.getId(),
            id
        );

        creation.setPublished(false);
        creation.setPublishedAt(null);

        return toCreation(
            creationRepository.saveAndFlush(creation),
            user.getId()
        );
    }

    // GET PUBLIC GALLERY

    @Transactional(readOnly = true)
    public List<CreativeDto.CreationResponse> getGallery(
        String email,
        int page
    ) {

        User user = findUser(email);

        return creationRepository
            .findByPublishedTrueOrderByPublishedAtDescIdDesc(
                PageRequest.of(Math.max(0, page), 30)
            )
            .stream()
            .map(item -> toCreation(item, user.getId()))
            .toList();
    }

    // SHARE CREATION TO SOCIAL FEED

    @Transactional
    public void shareToFeed(
        String email,
        Long creationId
    ) {

        User user = findUser(email);

        Creation creation = findOwnedCreation(
            user.getId(),
            creationId
        );

        if (!creation.isPublished()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Publish your creation before sharing it"
            );
        }

        Post post = new Post();

        post.setUser(user);

        post.setContent(
            creation.getTitle()
            + "\n\n"
            + creation.getDescription()
        );

        post.setImageUrl(creation.getImageUrl());

        post.setWorld(WorldType.CREATIVE);

        postRepository.save(post);
    }

    // CREATE JOURNAL ENTRY

    @Transactional
    public CreativeDto.JournalResponse createJournal(
        String email,
        CreativeDto.JournalRequest request
    ) {

        User user = findUser(email);

        CreativeJournalEntry entry =
            new CreativeJournalEntry();

        entry.setUser(user);

        entry.setTitle(
            clean(request.title(), 1, 150)
        );

        entry.setContent(
            clean(request.content(), 1, 3000)
        );

        return toJournal(
            journalRepository.saveAndFlush(entry)
        );
    }

    // GET PRIVATE JOURNAL

    @Transactional(readOnly = true)
    public List<CreativeDto.JournalResponse> getJournal(
        String email
    ) {

        User user = findUser(email);

        return journalRepository
            .findByUserIdOrderByUpdatedAtDesc(user.getId())
            .stream()
            .map(this::toJournal)
            .toList();
    }

    // UPDATE JOURNAL

    @Transactional
    public CreativeDto.JournalResponse updateJournal(
        String email,
        Long id,
        CreativeDto.JournalRequest request
    ) {

        User user = findUser(email);

        CreativeJournalEntry entry = journalRepository
            .findByIdAndUserId(id, user.getId())
            .orElseThrow(() ->
                notFound("Journal entry not found")
            );

        entry.setTitle(
            clean(request.title(), 1, 150)
        );

        entry.setContent(
            clean(request.content(), 1, 3000)
        );

        return toJournal(
            journalRepository.saveAndFlush(entry)
        );
    }

    // DELETE JOURNAL

    @Transactional
    public void deleteJournal(
        String email,
        Long id
    ) {

        User user = findUser(email);

        CreativeJournalEntry entry = journalRepository
            .findByIdAndUserId(id, user.getId())
            .orElseThrow(() ->
                notFound("Journal entry not found")
            );

        journalRepository.delete(entry);
    }

    // HELPER METHODS

    private User findUser(String email) {

        return userRepository
            .findByEmail(email)
            .orElseThrow(() ->
                notFound("User not found")
            );
    }

    private User lockUser(String email) {

        return entityManager.createQuery(
            "SELECT u FROM User u WHERE u.email = :email",
            User.class
        )
        .setParameter("email", email)
        .setLockMode(LockModeType.PESSIMISTIC_WRITE)
        .getResultList()
        .stream()
        .findFirst()
        .orElseThrow(() ->
            notFound("User not found")
        );
    }

    private Creation findOwnedCreation(
        Long userId,
        Long creationId
    ) {

        return creationRepository
            .findByIdAndUserId(creationId, userId)
            .orElseThrow(() ->
                notFound("Creation not found")
            );
    }

    private void applyCreationRequest(
        Creation creation,
        CreativeDto.CreationRequest request
    ) {

        creation.setTitle(
            clean(request.title(), 1, 150)
        );

        creation.setCategory(request.category());

        creation.setDescription(
            clean(request.description(), 1, 1800)
        );

        creation.setImageUrl(
            validateImageUrl(request.imageUrl())
        );
    }

    private String validateImageUrl(String value) {

        return ImageUrlValidator.validate(value);
    }

    private String clean(
        String value,
        int min,
        int max
    ) {

        String result =
            value == null ? "" : value.trim();

        if (
            result.length() < min ||
            result.length() > max
        ) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Text must contain between "
                + min + " and " + max + " characters"
            );
        }

        return result;
    }

    private CreativeDto.CreationResponse toCreation(
        Creation creation,
        Long userId
    ) {

        User author = creation.getUser();

        return new CreativeDto.CreationResponse(
            creation.getId(),
            author.getId(),
            author.getFullName(),
            author.getUsername(),
            author.getProfileImageUrl(),
            creation.getTitle(),
            creation.getCategory(),
            creation.getDescription(),
            creation.getImageUrl(),
            creation.isPublished(),
            author.getId().equals(userId),
            creation.getCreatedAt()
        );
    }

    private CreativeDto.JournalResponse toJournal(
        CreativeJournalEntry entry
    ) {

        return new CreativeDto.JournalResponse(
            entry.getId(),
            entry.getTitle(),
            entry.getContent(),
            entry.getCreatedAt(),
            entry.getUpdatedAt()
        );
    }

    private ResponseStatusException notFound(
        String message
    ) {

        return new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            message
        );
    }
}