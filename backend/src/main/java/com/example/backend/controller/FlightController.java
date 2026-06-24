package com.example.backend.controller;

import com.example.backend.model.Flight;
import com.example.backend.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Flight Management", description = "Endpoints for managing flight inventory and searching available flights")
public class FlightController {

    @Autowired
    private FlightRepository flightRepository;

    @GetMapping
    @Operation(summary = "Get all flights", description = "Retrieves all flights, optionally filtered by origin and destination")
    public List<Flight> getAllFlights(@RequestParam(required = false) String origin, 
                                      @RequestParam(required = false) String destination) {
        if (origin != null && destination != null) {
            return flightRepository.findByOriginAndDestination(origin, destination);
        }
        return flightRepository.findAll();
    }

    @GetMapping("/{id}")
    public Flight getFlightById(@PathVariable Long id) {
        return flightRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Flight createFlight(@RequestBody Flight flight) {
        return flightRepository.save(flight);
    }

    @PutMapping("/{id}")
    public Flight updateFlight(@PathVariable Long id, @RequestBody Flight updatedFlight) {
        return flightRepository.findById(id)
                .map(flight -> {
                    flight.setFlightNumber(updatedFlight.getFlightNumber());
                    flight.setOrigin(updatedFlight.getOrigin());
                    flight.setDestination(updatedFlight.getDestination());
                    flight.setDepartureTime(updatedFlight.getDepartureTime());
                    flight.setArrivalTime(updatedFlight.getArrivalTime());
                    flight.setPrice(updatedFlight.getPrice());
                    flight.setAvailableSeats(updatedFlight.getAvailableSeats());
                    flight.setStatus(updatedFlight.getStatus());
                    return flightRepository.save(flight);
                })
                .orElseGet(() -> {
                    updatedFlight.setId(id);
                    return flightRepository.save(updatedFlight);
                });
    }
}
