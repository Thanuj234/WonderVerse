package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.wonderverse.entity.PostReaction;

public interface PostReactionRepository
        extends JpaRepository<PostReaction, Long> {

    Optional<PostReaction> findByPostIdAndUserId(
        Long postId,
        Long userId
    );

    long countByPostId(Long postId);

    @Query("""
        SELECT r.reactionType, COUNT(r)
        FROM PostReaction r
        WHERE r.post.id = :postId
        GROUP BY r.reactionType
        """)
    List<Object[]> countReactionsByType(
        @Param("postId") Long postId
    );
}