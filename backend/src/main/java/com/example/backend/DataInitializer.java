package com.example.backend;

import com.example.backend.model.Flight;
import com.example.backend.repository.FlightRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(FlightRepository flightRepository) {
        return args -> {
            flightRepository.save(new Flight("FL100", "New York", "London", LocalDateTime.now().plusDays(1), LocalDateTime.now().plusDays(1).plusHours(7), 450.0, 150, "ON_TIME"));
            flightRepository.save(new Flight("FL200", "Los Angeles", "Tokyo", LocalDateTime.now().plusDays(2), LocalDateTime.now().plusDays(3).plusHours(2), 850.0, 200, "SCHEDULED"));
            flightRepository.save(new Flight("FL300", "London", "Paris", LocalDateTime.now().plusDays(1).plusHours(4), LocalDateTime.now().plusDays(1).plusHours(5), 120.0, 50, "DELAYED"));
            flightRepository.save(new Flight("FL400", "New York", "Paris", LocalDateTime.now().plusDays(5), LocalDateTime.now().plusDays(5).plusHours(8), 550.0, 10, "SCHEDULED"));
        };
    }
}
