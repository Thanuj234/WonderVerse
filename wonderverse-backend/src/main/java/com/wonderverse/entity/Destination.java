package com.wonderverse.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import com.wonderverse.enums.DestinationCategory;

@Entity
@Table(
    name = "destinations",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"country_id", "name"}
    )
)
@Getter
@Setter
@NoArgsConstructor
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "country_id", nullable = false)
    private Country country;

    @Column(nullable = false, length = 150)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private DestinationCategory category;

    @Column(length = 150)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 1000)
    private String imageUrl;

    @Column(length = 200)
    private String bestTimeToVisit;

    @Column(columnDefinition = "TEXT")
    private String thingsToDo;

    @Column(columnDefinition = "TEXT")
    private String funFact;
}