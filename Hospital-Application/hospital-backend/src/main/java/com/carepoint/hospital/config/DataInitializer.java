package com.carepoint.hospital.config;

import com.carepoint.hospital.entity.Doctor;
import com.carepoint.hospital.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedDoctors(DoctorRepository repository, PasswordEncoder encoder) {
        return args -> {
            if (repository.count() > 0) return;
            add(repository, encoder, "Dr. John Smith", "Cardiologist", 12, "MBBS, MD", "Available", 800, "doctor@carepoint.com", "doctor123");
            add(repository, encoder, "Dr. Sarah Johnson", "Dermatologist", 8, "MBBS, MD", "Available", 800, "sarah@carepoint.com", "sarah123");
            add(repository, encoder, "Dr. Michael Brown", "Neurologist", 15, "MBBS, MD", "Unavailable", 800, "michael@carepoint.com", "michael123");
            add(repository, encoder, "Dr. Emily Davis", "Pediatrician", 10, "MBBS, MD", "Available", 800, "emily@carepoint.com", "emily123");
            add(repository, encoder, "Dr. James Wilson", "Cardiologist", 7, "MBBS, MD", "Available", 800, "james@carepoint.com", "james123");
            add(repository, encoder, "Dr. Olivia Martin", "Dermatologist", 9, "MBBS, MD", "Available", 800, "olivia@carepoint.com", "olivia123");
        };
    }
    private void add(DoctorRepository repository, PasswordEncoder encoder, String name, String specialization, int experience, String qualification, String availability, double fee, String email, String password) {
        Doctor doctor = new Doctor(name, specialization, experience, qualification, availability, fee);
        doctor.setEmail(email);
        doctor.setPassword(encoder.encode(password));
        repository.save(doctor);
    }
}
