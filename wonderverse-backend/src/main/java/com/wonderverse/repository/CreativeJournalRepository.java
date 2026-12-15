package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.CreativeJournalEntry;

public interface CreativeJournalRepository
        extends JpaRepository<CreativeJournalEntry, Long> {

    List<CreativeJournalEntry>
        findByUserIdOrderByUpdatedAtDesc(Long userId);

    Optional<CreativeJournalEntry> findByIdAndUserId(
        Long id,
        Long userId
    );
}