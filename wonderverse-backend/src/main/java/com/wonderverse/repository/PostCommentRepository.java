package com.wonderverse.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.PostComment;

public interface PostCommentRepository
        extends JpaRepository<PostComment, Long> {

    @EntityGraph(attributePaths = {"user"})
    Page<PostComment>
        findByPostIdOrderByCreatedAtDescIdDesc(
            Long postId,
            Pageable pageable
        );

    Optional<PostComment> findByIdAndPostId(
        Long commentId,
        Long postId
    );

    long countByPostId(Long postId);
}