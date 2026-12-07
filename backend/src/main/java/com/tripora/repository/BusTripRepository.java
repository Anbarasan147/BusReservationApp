package com.tripora.repository;

import com.tripora.entity.BusTrip;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BusTripRepository extends JpaRepository<BusTrip, Long> {
    List<BusTrip> findByFromCityIgnoreCaseAndToCityIgnoreCase(String fromCity, String toCity);
}

