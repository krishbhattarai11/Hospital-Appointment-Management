
package com.carepoint.hospital.controller;

import com.carepoint.hospital.entity.Patient;
import com.carepoint.hospital.service.PatientService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    // Get all patients
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {

        return ResponseEntity.ok(
                patientService.getAllPatients()
        );
    }

    // Get patient by ID
    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(
            @PathVariable Long id) {

        Patient patient = patientService.getPatientById(id);

        if (patient == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(patient);
    }

    // Register a new patient
    @PostMapping
    public ResponseEntity<?> addPatient(
            @Valid @RequestBody Patient patient) {

        if (patientService.emailExists(patient.getEmail())) {
            return ResponseEntity.status(409)
                    .body("Email is already registered!");
        }

        Patient savedPatient = patientService.addPatient(patient);

        return ResponseEntity.status(201).body(savedPatient);
    }

    // Update patient
    @PutMapping("/{id}")
    public ResponseEntity<?> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody Patient patient) {

        Patient existingPatient = patientService.getPatientById(id);

        if (existingPatient == null) {
            return ResponseEntity.notFound().build();
        }

        if (patientService.emailExistsForOtherPatient(
                patient.getEmail(), id)) {

            return ResponseEntity.status(409)
                    .body("Email is already registered!");
        }

        Patient updatedPatient =
                patientService.updatePatient(id, patient);

        return ResponseEntity.ok(updatedPatient);
    }

    // Delete patient
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(
            @PathVariable Long id) {

        Patient patient = patientService.getPatientById(id);

        if (patient == null) {
            return ResponseEntity.notFound().build();
        }

        patientService.deletePatient(id);

        return ResponseEntity.noContent().build();
    }
}
