package com.tripora.controller;

import com.tripora.entity.Offer;
import com.tripora.repository.OfferRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/offers")
public class OfferController {
    private final OfferRepository repo;

    public OfferController(OfferRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Offer> getOffers() {
        return repo.findByActiveTrue();
    }
}

