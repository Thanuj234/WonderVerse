package com.wonderverse.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.wonderverse.entity.Destination;

public interface DestinationRepository
        extends JpaRepository<Destination, Long> {

    List<Destination> findAllByOrderByNameAsc();

    boolean existsByCountryIdAndName(
        Long countryId,
        String name
    );

    List<Destination>
        findByCountryCountryCodeIgnoreCaseOrderByNameAsc(
            String countryCode
        );
}