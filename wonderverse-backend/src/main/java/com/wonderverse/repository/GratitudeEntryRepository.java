package com.wonderverse.repository;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.GratitudeEntry;
public interface GratitudeEntryRepository extends JpaRepository<GratitudeEntry,Long> {
 List<GratitudeEntry> findByUserIdOrderByCreatedAtDescIdDesc(Long userId);
 Optional<GratitudeEntry> findByIdAndUserId(Long id,Long userId);
}
