package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.wonderverse.entity.User;

@Repository
public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);
    List<User>
findByUsernameContainingIgnoreCaseOrFullNameContainingIgnoreCase(
    String username,
    String fullName,
    Pageable pageable
);

    boolean existsByEmail(String email);

    boolean existsByUsername(String username);

}