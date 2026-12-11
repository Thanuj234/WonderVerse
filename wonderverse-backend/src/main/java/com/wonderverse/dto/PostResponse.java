package com.wonderverse.dto;

import java.time.LocalDateTime;

import com.wonderverse.enums.WorldType;

public record PostResponse(

    Long id,

    UserSummaryResponse author,

    String content,

    String imageUrl,

    WorldType world,

    LocalDateTime createdAt,

    LocalDateTime updatedAt,

    boolean ownedByMe

) {
}