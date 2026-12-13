package com.wonderverse.dto;

import java.util.Map;

import com.wonderverse.enums.ReactionType;

public record ReactionResponse(

    Long postId,

    long totalReactions,

    Map<ReactionType, Long> reactionCounts,

    ReactionType myReaction

) {
}