package com.wonderverse.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "countries")
@Getter
@Setter
@NoArgsConstructor
public class Country {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, unique = true, length = 10)
    private String countryCode;

    @Column(nullable = false, length = 100)
    private String capital;

    @Column(nullable = false, length = 50)
    private String continent;

    @Column(length = 150)
    private String language;

    @Column(length = 200)
    private String tagline;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String culture;

    @Column(columnDefinition = "TEXT")
    private String food;

    @Column(columnDefinition = "TEXT")
    private String landmarks;

    @Column(columnDefinition = "TEXT")
    private String traditions;

    @Column(columnDefinition = "TEXT")
    private String funFact;

    @Column(length = 1000)
    private String imageUrl;
}