package com.wonderverse.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.wonderverse.dto.ConnectDto;
import com.wonderverse.service.ConnectService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/connect")
public class ConnectController {

    private final ConnectService connectService;

    public ConnectController(
        ConnectService connectService
    ) {

        this.connectService = connectService;
    }

    @GetMapping("/discover")
    public List<ConnectDto.Person> discover(

        @RequestParam(defaultValue = "")
        String keyword,

        Authentication authentication
    ) {

        return connectService.discoverPeople(
            authentication.getName(),
            keyword
        );
    }

    @GetMapping("/connections")
    public List<ConnectDto.Connection> getConnections(
        Authentication authentication
    ) {

        return connectService.getConnections(
            authentication.getName()
        );
    }

    @PostMapping("/requests/{userId}")
    public ConnectDto.Connection sendRequest(

        @PathVariable Long userId,

        Authentication authentication
    ) {

        return connectService.sendRequest(
            authentication.getName(),
            userId
        );
    }

    @PutMapping("/requests/{id}/accept")
    public ConnectDto.Connection acceptRequest(

        @PathVariable Long id,

        Authentication authentication
    ) {

        return connectService.acceptRequest(
            authentication.getName(),
            id
        );
    }

    @PutMapping("/requests/{id}/reject")
    public ResponseEntity<Void> rejectRequest(

        @PathVariable Long id,

        Authentication authentication
    ) {

        connectService.rejectRequest(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }

    @PutMapping("/requests/{id}/cancel")
    public ResponseEntity<Void> cancelRequest(

        @PathVariable Long id,

        Authentication authentication
    ) {

        connectService.cancelRequest(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/connections/{id}")
    public ResponseEntity<Void> removeConnection(

        @PathVariable Long id,

        Authentication authentication
    ) {

        connectService.removeConnection(
            authentication.getName(),
            id
        );

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/messages/{userId}")
    public List<ConnectDto.Message> getMessages(

        @PathVariable Long userId,

        @RequestParam(defaultValue = "0")
        int page,

        Authentication authentication
    ) {

        return connectService.getConversation(
            authentication.getName(),
            userId,
            page
        );
    }

    @PostMapping("/messages/{userId}")
    public ConnectDto.Message sendMessage(

        @PathVariable Long userId,

        @Valid @RequestBody
        ConnectDto.MessageRequest request,

        Authentication authentication
    ) {

        return connectService.sendMessage(
            authentication.getName(),
            userId,
            request
        );
    }

    @PutMapping("/messages/{userId}/read")
    public ResponseEntity<Void> markRead(

        @PathVariable Long userId,

        Authentication authentication
    ) {

        connectService.markRead(
            authentication.getName(),
            userId
        );

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/messages/unread")
    public Map<String, Long> unreadCount(
        Authentication authentication
    ) {

        return connectService.getUnreadCount(
            authentication.getName()
        );
    }
}