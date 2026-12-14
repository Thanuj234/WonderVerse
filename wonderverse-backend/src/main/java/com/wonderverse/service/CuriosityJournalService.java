package com.wonderverse.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.wonderverse.dto.JournalRequest;
import com.wonderverse.dto.JournalResponse;
import com.wonderverse.entity.CuriosityJournal;
import com.wonderverse.entity.KnowledgeTopic;
import com.wonderverse.entity.User;
import com.wonderverse.repository.CuriosityJournalRepository;
import com.wonderverse.repository.KnowledgeTopicRepository;
import com.wonderverse.repository.UserRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;

@Service
public class CuriosityJournalService {

    private final UserRepository userRepository;

    private final KnowledgeTopicRepository topicRepository;

    private final CuriosityJournalRepository journalRepository;

    private final EntityManager entityManager;

    public CuriosityJournalService(
        UserRepository userRepository,
        KnowledgeTopicRepository topicRepository,
        CuriosityJournalRepository journalRepository,
        EntityManager entityManager
    ) {

        this.userRepository = userRepository;
        this.topicRepository = topicRepository;
        this.journalRepository = journalRepository;
        this.entityManager = entityManager;
    }

    // Save a new discovery

    @Transactional
    public JournalResponse saveDiscovery(
        String email,
        Long topicId,
        JournalRequest request
    ) {

        User user = entityManager.createQuery(
            "SELECT u FROM User u WHERE u.email = :email",
            User.class
        )
        .setParameter("email", email)
        .setLockMode(LockModeType.PESSIMISTIC_WRITE)
        .getResultList()
        .stream()
        .findFirst()
        .orElseThrow(() ->
            new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found"
            )
        );

        KnowledgeTopic topic = topicRepository
            .findById(topicId)
            .filter(KnowledgeTopic::isActive)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Knowledge topic not found"
                )
            );

        var existing = journalRepository
            .findByUserIdAndTopicId(
                user.getId(),
                topicId
            );

        if (existing.isPresent()) {

            return mapToResponse(existing.get());
        }

        CuriosityJournal journal =
            new CuriosityJournal();

        journal.setUser(user);

        journal.setTopic(topic);

        journal.setReflection(
            normalizeReflection(request.reflection())
        );

        return mapToResponse(
            journalRepository.saveAndFlush(journal)
        );
    }

    // Retrieve personal journal

    @Transactional(readOnly = true)
    public List<JournalResponse> getMyJournal(
        String email
    ) {

        User user = findUser(email);

        return journalRepository
            .findByUserIdOrderByUpdatedAtDescIdDesc(
                user.getId()
            )
            .stream()
            .map(this::mapToResponse)
            .toList();
    }

    // Retrieve a single journal entry

    @Transactional(readOnly = true)
    public JournalResponse getEntry(
        String email,
        Long entryId
    ) {

        User user = findUser(email);

        return mapToResponse(
            findOwnedEntry(entryId, user.getId())
        );
    }

    // Update personal reflection

    @Transactional
    public JournalResponse updateEntry(
        String email,
        Long entryId,
        JournalRequest request
    ) {

        User user = findUser(email);

        CuriosityJournal journal =
            findOwnedEntry(entryId, user.getId());

        journal.setReflection(
            normalizeReflection(request.reflection())
        );

        return mapToResponse(
            journalRepository.saveAndFlush(journal)
        );
    }

    // Delete journal entry

    @Transactional
    public void deleteEntry(
        String email,
        Long entryId
    ) {

        User user = findUser(email);

        CuriosityJournal journal =
            findOwnedEntry(entryId, user.getId());

        journalRepository.delete(journal);
    }

    // Check whether a topic is already saved

    @Transactional(readOnly = true)
    public boolean isTopicSaved(
        String email,
        Long topicId
    ) {

        User user = findUser(email);

        return journalRepository
            .existsByUserIdAndTopicId(
                user.getId(),
                topicId
            );
    }

    // Find authenticated user

    private User findUser(String email) {

        return userRepository.findByEmail(email)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "User not found"
                )
            );
    }

    // Validate journal ownership

    private CuriosityJournal findOwnedEntry(
        Long entryId,
        Long userId
    ) {

        return journalRepository
            .findByIdAndUserId(entryId, userId)

            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Journal entry not found"
                )
            );
    }

    private String normalizeReflection(
        String reflection
    ) {

        if (reflection == null) {
            return "";
        }

        return reflection.trim();
    }

    // Convert entity into response DTO

    private JournalResponse mapToResponse(
        CuriosityJournal journal
    ) {

        KnowledgeTopic topic = journal.getTopic();

        return new JournalResponse(

            journal.getId(),

            topic.getId(),

            topic.getTitle(),

            topic.getSlug(),

            topic.getCategory(),

            topic.getSummary(),

            journal.getReflection(),

            journal.getCreatedAt(),

            journal.getUpdatedAt()
        );
    }
}