package com.wonderverse.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
    name = "topic_connections",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_topic_connection",
            columnNames = {
                "source_topic_id",
                "target_topic_id"
            }
        )
    }
)
@Getter
@Setter
@NoArgsConstructor
public class TopicConnection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
        name = "source_topic_id",
        nullable = false
    )
    private KnowledgeTopic sourceTopic;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
        name = "target_topic_id",
        nullable = false
    )
    private KnowledgeTopic targetTopic;

    @Column(nullable = false, length = 500)
    private String relationship;

}