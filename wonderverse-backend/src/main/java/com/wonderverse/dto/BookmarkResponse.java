package com.wonderverse.dto;

public record BookmarkResponse(

    Long postId,

    boolean saved,

    long totalSaved

) {
}