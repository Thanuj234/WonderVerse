package com.wonderverse.entity;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="email_otps") @Getter @Setter @NoArgsConstructor
public class EmailOtp {
 @Id @Column(length=180) private String id;
 @Column(nullable=false) private String hash;
 private long issuedAt;
 private long windowStart;
 private int sends;
 private int attempts;
 private boolean used;
}
