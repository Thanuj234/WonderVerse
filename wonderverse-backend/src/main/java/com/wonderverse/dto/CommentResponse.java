package com.wonderverse.dto;

import java.time.LocalDateTime;

public record CommentResponse(

    Long id,

    Long postId,

    Long userId,

    String fullName,

    String username,

    String profileImageUrl,

    String content,

    LocalDateTime createdAt,

    LocalDateTime updatedAt,

    boolean ownedByMe

) {
}