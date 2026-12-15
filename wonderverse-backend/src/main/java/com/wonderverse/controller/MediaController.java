package com.wonderverse.controller;

import com.wonderverse.dto.MediaResponse;
import com.wonderverse.service.MediaService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/media")
public class MediaController {

    private final MediaService mediaService;

    public MediaController(
            MediaService mediaService
    ) {
        this.mediaService = mediaService;
    }

    @PostMapping(
        value = "/upload",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<MediaResponse> uploadImage(
            @RequestParam("file") MultipartFile file
    ) {

        MediaResponse response =
                mediaService.uploadImage(file);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}