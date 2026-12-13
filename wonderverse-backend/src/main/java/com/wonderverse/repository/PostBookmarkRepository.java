package com.wonderverse.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.PostBookmark;
import com.wonderverse.enums.WorldType;

public interface PostBookmarkRepository
        extends JpaRepository<PostBookmark, Long> {

    Optional<PostBookmark> findByUserIdAndPostId(
        Long userId,
        Long postId
    );

    boolean existsByUserIdAndPostId(
        Long userId,
        Long postId
    );

    @EntityGraph(attributePaths = {
        "post",
        "post.user"
    })
    Page<PostBookmark>
        findByUserIdOrderByCreatedAtDescIdDesc(
            Long userId,
            Pageable pageable
        );

    @EntityGraph(attributePaths = {
        "post",
        "post.user"
    })
    Page<PostBookmark>
        findByUserIdAndPostWorldOrderByCreatedAtDescIdDesc(
            Long userId,
            WorldType world,
            Pageable pageable
        );

    long countByUserId(Long userId);
}