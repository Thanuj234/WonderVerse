package com.wonderverse.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.MemoryGameResult;
public interface MemoryGameResultRepository extends JpaRepository<MemoryGameResult,Long> {
 List<MemoryGameResult> findByUserIdOrderByCreatedAtDescIdDesc(Long userId);
 
}
