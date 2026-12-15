package com.wonderverse.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
@Entity @Table(name="notifications", indexes=@Index(name="idx_notification_recipient",columnList="recipient_id,id"))
@Getter @Setter @NoArgsConstructor
public class Notification {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(name="recipient_id",nullable=false) private Long recipientId;
 @Column(nullable=false,length=30) private String category;
 @Column(nullable=false,length=250) private String title;
 @Column(nullable=false,length=250) private String target;
 @Column(nullable=false) private boolean readStatus;
 @Column(nullable=false) private Instant createdAt=Instant.now();
}
