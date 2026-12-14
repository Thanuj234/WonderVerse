package com.wonderverse.repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.DailyJoyCompletion;
public interface DailyJoyCompletionRepository extends JpaRepository<DailyJoyCompletion,Long> {
 List<DailyJoyCompletion> findByUserIdOrderByCreatedAtDescIdDesc(Long userId);
 Optional<DailyJoyCompletion> findByUserIdAndChallengeDate(Long userId, LocalDate challengeDate);
}
