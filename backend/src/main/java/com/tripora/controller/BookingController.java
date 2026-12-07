package com.tripora.controller;

import com.tripora.entity.Booking;
import com.tripora.repository.BookingRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository repo;

    public BookingController(BookingRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Booking> listBookings() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        String code = "TP-" + ThreadLocalRandom.current().nextInt(100000, 999999);
        booking.setBookingCode(code);
        booking.setStatus("CONFIRMED");
        return repo.save(booking);
    }

    @PostMapping("/{bookingCode}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable String bookingCode) {
        return repo.findByBookingCode(bookingCode)
                .map(b -> {
                    b.setStatus("CANCELLED");
                    return ResponseEntity.ok(repo.save(b));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}

