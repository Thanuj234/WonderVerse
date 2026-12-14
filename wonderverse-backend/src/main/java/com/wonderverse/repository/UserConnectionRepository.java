package com.wonderverse.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.wonderverse.entity.UserConnection;

public interface UserConnectionRepository
        extends JpaRepository<UserConnection, Long> {

    Optional<UserConnection> findByPairKey(
        String pairKey
    );

    @EntityGraph(
        attributePaths = {
            "requester",
            "receiver"
        }
    )
    @Query("""
        SELECT c FROM UserConnection c
        WHERE c.requester.id = :userId
           OR c.receiver.id = :userId
        ORDER BY c.updatedAt DESC
    """)
    List<UserConnection> findUserConnections(
        @Param("userId") Long userId
    );
}