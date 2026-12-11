package com.wonderverse.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.Post;
import com.wonderverse.enums.WorldType;

public interface PostRepository
        extends JpaRepository<Post, Long> {

    Page<Post> findByWorld(
        WorldType world,
        Pageable pageable
    );

    Page<Post> findByUserUsername(
        String username,
        Pageable pageable
    );
}