package com.wonderverse.entity;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import com.wonderverse.enums.AdventurePreference;
import com.wonderverse.enums.Role;
import com.wonderverse.enums.WorldType;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, unique = true, length = 30)
    private String username;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(length = 500)
    private String bio;

    @Column(length = 100)
    private String country;

    @Column(length = 500)
    private String profileImage;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role = Role.USER;

    @Column(nullable = false)
    private int xp = 0;

    @Column(nullable = false)
    private boolean onboardingCompleted = false;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    public void onCreate() {

        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();

    }

    @PreUpdate
    public void onUpdate() {

        updatedAt = LocalDateTime.now();

    }
    @Column(length = 50)
private String language;

private Integer adventureMinutes;

@Enumerated(EnumType.STRING)
@Column(length = 20)
private AdventurePreference adventurePreference;

@ManyToMany(fetch = FetchType.LAZY)
@JoinTable(
    name = "user_interests",
    joinColumns = @JoinColumn(name = "user_id"),
    inverseJoinColumns = @JoinColumn(name = "interest_id")
)
private Set<Interest> interests = new HashSet<>();

@ElementCollection(fetch = FetchType.LAZY)
@CollectionTable(
    name = "user_preferred_worlds",
    joinColumns = @JoinColumn(name = "user_id")
)
@Enumerated(EnumType.STRING)
@Column(name = "world", nullable = false)
private Set<WorldType> preferredWorlds = new HashSet<>();
}