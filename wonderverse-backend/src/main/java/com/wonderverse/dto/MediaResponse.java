package com.wonderverse.dto;

public record MediaResponse(
    String fileName,
    String imageUrl,
    long size,
    String contentType
) {}