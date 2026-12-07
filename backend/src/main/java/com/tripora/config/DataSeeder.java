package com.tripora.config;

import com.tripora.entity.BusTrip;
import com.tripora.entity.Offer;
import com.tripora.repository.BusTripRepository;
import com.tripora.repository.OfferRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {
    private final BusTripRepository tripRepo;
    private final OfferRepository offerRepo;

    public DataSeeder(BusTripRepository tripRepo, OfferRepository offerRepo) {
        this.tripRepo = tripRepo;
        this.offerRepo = offerRepo;
    }

    @Override
    public void run(String... args) {
        if (tripRepo.count() == 0) {
            tripRepo.saveAll(List.of(
                createTrip("Chennai", "Bengaluru", "KPN Travels", "AC Sleeper (2+1)", "10:30 PM", "06:15 AM", "7h 45m", 1050, 12, "4.6", "Live tracking · Water bottle", true, true, false, true, true, true, 22),
                createTrip("Chennai", "Bengaluru", "IntrCity SmartBus", "AC Sleeper", "09:50 PM", "05:40 AM", "7h 50m", 1199, 8, "4.7", "Live tracking · Charging point", true, true, false, true, true, false, 21),
                createTrip("Chennai", "Bengaluru", "Yolo Bus", "AC Semi-Sleeper", "11:15 PM", "07:20 AM", "8h 05m", 899, 17, "4.4", "Charging point · CCTV", true, false, true, false, false, true, 23),
                createTrip("Chennai", "Bengaluru", "Orange Tours", "AC Sleeper (2+1)", "10:00 PM", "06:00 AM", "8h 00m", 999, 5, "4.5", "Live tracking · Blanket", true, true, false, true, false, false, 22)
            ));
        }

        if (offerRepo.count() == 0) {
            offerRepo.saveAll(List.of(
                createOffer("FIRSTTRIP", "NEW USERS", "₹250 OFF", "Use FIRSTTRIP", "✦", "flat", 250),
                createOffer("WEEKEND10", "WEEKEND TRAVEL", "10% OFF", "Use WEEKEND10", "☀", "percent", 10),
                createOffer("UPI75", "UPI PAYMENTS", "Extra ₹75 OFF", "Use UPI75", "◈", "flat", 75)
            ));
        }
    }

    private BusTrip createTrip(String from, String to, String name, String type, String depart, String arrive,
                               String duration, int price, int seats, String rating, String amen,
                               boolean isAc, boolean isSleeper, boolean isSemiSleeper,
                               boolean liveTracking, boolean womenFriendly, boolean freeCancellation, int departHour) {
        BusTrip t = new BusTrip();
        t.setFromCity(from);
        t.setToCity(to);
        t.setTravelDate(LocalDate.now());
        t.setName(name);
        t.setType(type);
        t.setDepart(depart);
        t.setArrive(arrive);
        t.setDuration(duration);
        t.setPrice(price);
        t.setSeats(seats);
        t.setRating(rating);
        t.setAmen(amen);
        t.setAc(isAc);
        t.setSleeper(isSleeper);
        t.setSemiSleeper(isSemiSleeper);
        t.setLiveTracking(liveTracking);
        t.setWomenFriendly(womenFriendly);
        t.setFreeCancellation(freeCancellation);
        t.setDepartHour(departHour);
        return t;
    }

    private Offer createOffer(String code, String label, String title, String desc, String icon, String type, int value) {
        Offer o = new Offer();
        o.setCode(code);
        o.setLabel(label);
        o.setTitle(title);
        o.setDescription(desc);
        o.setIcon(icon);
        o.setType(type);
        o.setValue(value);
        return o;
    }
}

