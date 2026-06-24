package com.example.backend.controller;

import com.example.backend.model.Booking;
import com.example.backend.model.Flight;
import com.example.backend.repository.BookingRepository;
import com.example.backend.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @GetMapping
    public List<Booking> getBookingsByEmail(@RequestParam String email) {
        return bookingRepository.findByEmail(email);
    }

    @PostMapping
    public Booking createBooking(@RequestBody Map<String, Object> payload) {
        Long flightId = Long.valueOf(payload.get("flightId").toString());
        String passengerName = payload.get("passengerName").toString();
        String email = payload.get("email").toString();

        Flight flight = flightRepository.findById(flightId).orElseThrow(() -> new RuntimeException("Flight not found"));
        
        if (flight.getAvailableSeats() <= 0) {
            throw new RuntimeException("No available seats on this flight");
        }

        flight.setAvailableSeats(flight.getAvailableSeats() - 1);
        flightRepository.save(flight);

        Booking booking = new Booking(flight, passengerName, email, "CONFIRMED", LocalDateTime.now());
        return bookingRepository.save(booking);
    }
}
