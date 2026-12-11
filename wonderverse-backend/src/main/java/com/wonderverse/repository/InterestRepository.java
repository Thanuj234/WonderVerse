package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.Interest;

public interface InterestRepository
        extends JpaRepository<Interest, Long> {

    Optional<Interest> findByName(String name);

    boolean existsByName(String name);

    List<Interest> findAllByOrderByNameAsc();
}