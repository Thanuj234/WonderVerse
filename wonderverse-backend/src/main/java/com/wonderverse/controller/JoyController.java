package com.wonderverse.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.JoyActivityResponse;
import com.wonderverse.enums.JoyMood;
import com.wonderverse.service.JoyService;

@RestController
@RequestMapping("/api/joy")
public class JoyController {

    private final JoyService joyService;

    public JoyController(JoyService joyService) {

        this.joyService = joyService;
    }

    @GetMapping("/activities")
    public ResponseEntity<List<JoyActivityResponse>>
            getActivities(

                @RequestParam(required = false)
                JoyMood mood,

                Authentication authentication
            ) {

        return ResponseEntity.ok(

            joyService.getActivities(
                authentication.getName(),
                mood
            )
        );
    }

    @PostMapping("/activities/{activityId}/complete")
    public ResponseEntity<JoyActivityResponse.Completion>
            completeActivity(

                @PathVariable Long activityId,

                Authentication authentication
            ) {

        return ResponseEntity.ok(

            joyService.completeActivity(
                authentication.getName(),
                activityId
            )
        );
    }

    @GetMapping("/history")
    public ResponseEntity<List<JoyActivityResponse.History>>
            getHistory(

                Authentication authentication
            ) {

        return ResponseEntity.ok(

            joyService.getHistory(
                authentication.getName()
            )
        );
    }
}