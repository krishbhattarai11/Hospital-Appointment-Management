
package com.carepoint.hospital.service;

import com.carepoint.hospital.entity.Doctor;
import com.carepoint.hospital.repository.DoctorRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;

    public DoctorService(
            DoctorRepository doctorRepository,
            PasswordEncoder passwordEncoder) {

        this.doctorRepository = doctorRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Get all doctors
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // Get doctor by ID
    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id).orElse(null);
    }

    // Add a new doctor
    public Doctor addDoctor(Doctor doctor) {

        if (doctor.getPassword() != null &&
                !doctor.getPassword().isBlank()) {

            doctor.setPassword(
                passwordEncoder.encode(doctor.getPassword())
            );
        }

        return doctorRepository.save(doctor);
    }

    // Delete doctor
    public void deleteDoctor(Long id) {
        doctorRepository.deleteById(id);
    }

    // Update doctor
    public Doctor updateDoctor(Long id, Doctor updatedDoctor) {

        Doctor existingDoctor = doctorRepository.findById(id)
                .orElse(null);

        if (existingDoctor == null) {
            return null;
        }

        existingDoctor.setName(updatedDoctor.getName());
        existingDoctor.setSpecialization(updatedDoctor.getSpecialization());
        existingDoctor.setExperience(updatedDoctor.getExperience());
        existingDoctor.setQualification(updatedDoctor.getQualification());
        existingDoctor.setAvailability(updatedDoctor.getAvailability());
        existingDoctor.setConsultationFee(updatedDoctor.getConsultationFee());

        if (updatedDoctor.getEmail() != null &&
                !updatedDoctor.getEmail().isBlank()) {

            existingDoctor.setEmail(updatedDoctor.getEmail());
        }

        if (updatedDoctor.getPassword() != null &&
                !updatedDoctor.getPassword().isBlank()) {

            existingDoctor.setPassword(
                passwordEncoder.encode(updatedDoctor.getPassword())
            );
        }

        return doctorRepository.save(existingDoctor);
    }
}
