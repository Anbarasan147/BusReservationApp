package com.tripora.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "bus_trips")
public class BusTrip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fromCity;
    private String toCity;
    private LocalDate travelDate;
    private String name;
    private String type;
    private String depart;
    private String arrive;
    private String duration;
    private int price;
    private int seats;
    private String rating;
    private String amen;
    private boolean isAc;
    private boolean isSleeper;
    private boolean isSemiSleeper;
    private boolean liveTracking;
    private boolean womenFriendly;
    private boolean freeCancellation;
    private int departHour;

    public BusTrip() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFromCity() { return fromCity; }
    public void setFromCity(String fromCity) { this.fromCity = fromCity; }
    public String getToCity() { return toCity; }
    public void setToCity(String toCity) { this.toCity = toCity; }
    public LocalDate getTravelDate() { return travelDate; }
    public void setTravelDate(LocalDate travelDate) { this.travelDate = travelDate; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getDepart() { return depart; }
    public void setDepart(String depart) { this.depart = depart; }
    public String getArrive() { return arrive; }
    public void setArrive(String arrive) { this.arrive = arrive; }
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }
    public int getSeats() { return seats; }
    public void setSeats(int seats) { this.seats = seats; }
    public String getRating() { return rating; }
    public void setRating(String rating) { this.rating = rating; }
    public String getAmen() { return amen; }
    public void setAmen(String amen) { this.amen = amen; }
    public boolean isAc() { return isAc; }
    public void setAc(boolean ac) { isAc = ac; }
    public boolean isSleeper() { return isSleeper; }
    public void setSleeper(boolean sleeper) { isSleeper = sleeper; }
    public boolean isSemiSleeper() { return isSemiSleeper; }
    public void setSemiSleeper(boolean semiSleeper) { isSemiSleeper = semiSleeper; }
    public boolean isLiveTracking() { return liveTracking; }
    public void setLiveTracking(boolean liveTracking) { this.liveTracking = liveTracking; }
    public boolean isWomenFriendly() { return womenFriendly; }
    public void setWomenFriendly(boolean womenFriendly) { this.womenFriendly = womenFriendly; }
    public boolean isFreeCancellation() { return freeCancellation; }
    public void setFreeCancellation(boolean freeCancellation) { this.freeCancellation = freeCancellation; }
    public int getDepartHour() { return departHour; }
    public void setDepartHour(int departHour) { this.departHour = departHour; }
}

