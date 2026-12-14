package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CuriosityJournal;

public interface CuriosityJournalRepository
        extends JpaRepository<CuriosityJournal, Long> {

    @EntityGraph(attributePaths = {"topic"})
    List<CuriosityJournal>
        findByUserIdOrderByUpdatedAtDescIdDesc(Long userId);

    Optional<CuriosityJournal>
        findByUserIdAndTopicId(Long userId, Long topicId);

    Optional<CuriosityJournal>
        findByIdAndUserId(Long id, Long userId);

    boolean existsByUserIdAndTopicId(
        Long userId,
        Long topicId
    );
}