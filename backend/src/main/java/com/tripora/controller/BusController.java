package com.tripora.controller;

import com.tripora.entity.BusTrip;
import com.tripora.repository.BusTripRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/trips")
public class BusController {
    private final BusTripRepository repo;

    public BusController(BusTripRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<BusTrip> getTrips(
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {
        if (from != null && !from.isBlank() && to != null && !to.isBlank()) {
            List<BusTrip> matched = repo.findByFromCityIgnoreCaseAndToCityIgnoreCase(from.trim(), to.trim());
            if (!matched.isEmpty()) return matched;
        }
        return repo.findAll();
    }
}

