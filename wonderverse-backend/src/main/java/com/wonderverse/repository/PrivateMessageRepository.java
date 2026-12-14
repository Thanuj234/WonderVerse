package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.wonderverse.entity.PrivateMessage;

public interface PrivateMessageRepository
        extends JpaRepository<PrivateMessage, Long> {

    @Query("""
        SELECT m FROM PrivateMessage m
        WHERE
          (m.sender.id = :firstId
           AND m.receiver.id = :secondId)
        OR
          (m.sender.id = :secondId
           AND m.receiver.id = :firstId)
        ORDER BY m.sentAt DESC, m.id DESC
    """)
    List<PrivateMessage> findConversation(
        @Param("firstId") Long firstId,
        @Param("secondId") Long secondId,
        Pageable pageable
    );

    long countByReceiverIdAndReadStatusFalse(
        Long receiverId
    );

    long countBySenderIdAndReceiverIdAndReadStatusFalse(
        Long senderId,
        Long receiverId
    );

    @Modifying(clearAutomatically = true)
    @Query("""
        UPDATE PrivateMessage m
        SET m.readStatus = true
        WHERE m.sender.id = :senderId
          AND m.receiver.id = :receiverId
          AND m.readStatus = false
    """)
    int markConversationRead(
        @Param("senderId") Long senderId,
        @Param("receiverId") Long receiverId
    );
}