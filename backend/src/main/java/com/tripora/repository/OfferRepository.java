package com.tripora.repository;

import com.tripora.entity.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OfferRepository extends JpaRepository<Offer, Long> {
    List<Offer> findByActiveTrue();
    Optional<Offer> findByCodeIgnoreCase(String code);
}

