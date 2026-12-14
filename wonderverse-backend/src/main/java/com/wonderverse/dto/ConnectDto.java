package com.wonderverse.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.wonderverse.enums.ConnectionStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ConnectDto {

    public record Person(

        Long id,

        String fullName,

        String username,

        String country,

        String profileImageUrl,

        String relationship,

        Long connectionId,

        List<String> commonInterests

    ) {
    }

    public record Connection(

        Long id,

        Person person,

        ConnectionStatus status,

        boolean incoming,

        long unreadMessages,

        LocalDateTime createdAt

    ) {
    }

    public record MessageRequest(

        @NotBlank(message = "Message cannot be empty")

        @Size(
            max = 2000,
            message = "Message cannot exceed 2000 characters"
        )

        String content

    ) {
    }

    public record Message(

        Long id,

        Long senderId,

        Long receiverId,

        String content,

        boolean mine,

        boolean read,

        LocalDateTime sentAt

    ) {
    }
}