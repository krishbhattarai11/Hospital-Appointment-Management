
package com.carepoint.hospital.service;

import com.carepoint.hospital.entity.Patient;
import com.carepoint.hospital.repository.PatientRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    // Get all patients
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // Get patient by ID
    public Patient getPatientById(Long id) {
        return patientRepository.findById(id).orElse(null);
    }

    // Register a new patient
    public Patient addPatient(Patient patient) {

        patient.setPassword(
                passwordEncoder.encode(patient.getPassword())
        );

        return patientRepository.save(patient);
    }

    // Update patient
    public Patient updatePatient(Long id, Patient updatedPatient) {

        Patient existingPatient = patientRepository.findById(id)
                .orElse(null);

        if (existingPatient == null) {
            return null;
        }

        existingPatient.setName(updatedPatient.getName());
        existingPatient.setEmail(updatedPatient.getEmail());
        existingPatient.setPhone(updatedPatient.getPhone());
        existingPatient.setGender(updatedPatient.getGender());
        existingPatient.setAddress(updatedPatient.getAddress());

        // Update password only if a new password was provided
        if (updatedPatient.getPassword() != null
                && !updatedPatient.getPassword().isBlank()) {

            existingPatient.setPassword(
                    passwordEncoder.encode(updatedPatient.getPassword())
            );
        }

        return patientRepository.save(existingPatient);
    }

    // Delete patient
    public void deletePatient(Long id) {
        patientRepository.deleteById(id);
    }

    // Check duplicate email
    public boolean emailExists(String email) {
        return patientRepository.existsByEmail(email);
    }

    // Check duplicate email when updating
    public boolean emailExistsForOtherPatient(String email, Long id) {
        return patientRepository.existsByEmailAndIdNot(email, id);
    }
}
