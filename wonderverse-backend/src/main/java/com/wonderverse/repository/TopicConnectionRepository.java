package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.wonderverse.entity.TopicConnection;

public interface TopicConnectionRepository
        extends JpaRepository<TopicConnection, Long> {

    boolean existsBySourceTopicIdAndTargetTopicId(
        Long sourceTopicId,
        Long targetTopicId
    );

    @Query("""
        SELECT c FROM TopicConnection c
        JOIN FETCH c.sourceTopic s
        JOIN FETCH c.targetTopic t
        WHERE s.active = true
        AND t.active = true
        ORDER BY c.id
        """)
    List<TopicConnection> findAllActiveConnections();

}