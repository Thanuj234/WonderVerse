package com.wonderverse.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.KnowledgeGalaxyResponse;
import com.wonderverse.service.KnowledgeGalaxyService;

@RestController
@RequestMapping("/api/curiosity/galaxy")
public class KnowledgeGalaxyController {

    private final KnowledgeGalaxyService service;

    public KnowledgeGalaxyController(
        KnowledgeGalaxyService service
    ) {

        this.service = service;
    }

    @GetMapping
    public ResponseEntity<KnowledgeGalaxyResponse>
            getGalaxy() {

        return ResponseEntity.ok(
            service.getGalaxy()
        );
    }
}