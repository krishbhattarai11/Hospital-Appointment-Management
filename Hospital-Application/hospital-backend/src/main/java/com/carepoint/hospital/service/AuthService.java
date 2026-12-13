
package com.carepoint.hospital.service;

import java.util.Optional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.carepoint.hospital.dto.AuthRequest;
import com.carepoint.hospital.dto.AuthResponse;
import com.carepoint.hospital.entity.Patient;
import com.carepoint.hospital.entity.Doctor;
import com.carepoint.hospital.repository.PatientRepository;
import com.carepoint.hospital.repository.DoctorRepository;
import com.carepoint.hospital.security.JwtService;

@Service
public class AuthService {

        private final PatientRepository patientRepository;
        private final DoctorRepository doctorRepository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;

        @Value("${app.admin.email}")
        private String adminEmail;

        @Value("${app.admin.password}")
        private String adminPassword;

        public AuthService(
                        PatientRepository patientRepository,
                        DoctorRepository doctorRepository,
                        PasswordEncoder passwordEncoder,
                        JwtService jwtService) {

                this.patientRepository = patientRepository;
                this.doctorRepository = doctorRepository;
                this.passwordEncoder = passwordEncoder;
                this.jwtService = jwtService;
        }

        public AuthResponse login(AuthRequest request) {

                Optional<Patient> patient = patientRepository.findByEmail(request.getEmail());

                Optional<Doctor> doctor = doctorRepository.findByEmail(request.getEmail());
                // Admin login
                if (adminEmail.equalsIgnoreCase(request.getEmail()) &&
                                adminPassword.equals(request.getPassword())) {

                        String token = jwtService.generateToken(
                                        adminEmail, "ADMIN");

                        return new AuthResponse(
                                        token,
                                        adminEmail,
                                        "CarePoint Admin",
                                        "ADMIN",
                                        0L);
                }

                // Prevent ambiguity if the same email exists in both tables
                if (patient.isPresent() && doctor.isPresent()) {
                        throw new ResponseStatusException(
                                        HttpStatus.CONFLICT,
                                        "Email exists for multiple account types");
                }

                // Patient login
                if (patient.isPresent()) {

                        Patient p = patient.get();

                        if (p.getPassword() == null ||
                                        !passwordEncoder.matches(
                                                        request.getPassword(), p.getPassword())) {

                                throw new ResponseStatusException(
                                                HttpStatus.UNAUTHORIZED,
                                                "Invalid email or password");
                        }

                        String token = jwtService.generateToken(
                                        p.getEmail(), "PATIENT");

                        return new AuthResponse(
                                        token,
                                        p.getEmail(),
                                        p.getName(),
                                        "PATIENT",
                                        p.getId());
                }

                // Doctor login
                if (doctor.isPresent()) {

                        Doctor d = doctor.get();

                        if (d.getPassword() == null ||
                                        !passwordEncoder.matches(
                                                        request.getPassword(), d.getPassword())) {

                                throw new ResponseStatusException(
                                                HttpStatus.UNAUTHORIZED,
                                                "Invalid email or password");
                        }

                        String token = jwtService.generateToken(
                                        d.getEmail(), "DOCTOR");

                        return new AuthResponse(
                                        token,
                                        d.getEmail(),
                                        d.getName(),
                                        "DOCTOR",
                                        d.getId());
                }

                throw new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Invalid email or password");
        }
}
