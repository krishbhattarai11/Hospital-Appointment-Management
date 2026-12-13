
package com.carepoint.hospital.service;

import com.carepoint.hospital.dto.AppointmentRequest;
import com.carepoint.hospital.entity.*;
import com.carepoint.hospital.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository) {

        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    // Book appointment
    public Appointment bookAppointment(AppointmentRequest request) {

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Doctor not found"));

        if (!"Available".equalsIgnoreCase(doctor.getAvailability())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Doctor is not available");
        }

        boolean slotBooked =
                appointmentRepository
                .existsByDoctor_IdAndAppointmentDateAndAppointmentTimeAndStatusNotIn(
                        doctor.getId(),
                        request.getAppointmentDate(),
                        request.getAppointmentTime(),
                        List.of(
                                AppointmentStatus.REJECTED,
                                AppointmentStatus.CANCELLED
                        )
                );

        if (slotBooked) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This doctor's time slot is already booked");
        }

        Appointment appointment = new Appointment();

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setReason(request.getReason());
        appointment.setStatus(AppointmentStatus.PENDING);

        return appointmentRepository.save(appointment);
    }

    // Get all appointments
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // Get appointment by ID
    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id).orElse(null);
    }

    // Get appointments by patient
    public List<Appointment> getAppointmentsByPatient(Long patientId) {

        if (!patientRepository.existsById(patientId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Patient not found");
        }

        return appointmentRepository.findByPatient_Id(patientId);
    }

    // Get appointments by doctor
    public List<Appointment> getAppointmentsByDoctor(Long doctorId) {

        if (!doctorRepository.existsById(doctorId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Doctor not found");
        }

        return appointmentRepository.findByDoctor_Id(doctorId);
    }

    // Approve appointment
    public Appointment approveAppointment(Long id) {
        return changeStatus(id, AppointmentStatus.APPROVED,
                AppointmentStatus.PENDING);
    }

    // Reject appointment
    public Appointment rejectAppointment(Long id) {
        return changeStatus(id, AppointmentStatus.REJECTED,
                AppointmentStatus.PENDING);
    }

    // Cancel appointment
    public Appointment cancelAppointment(Long id) {

        Appointment appointment = findAppointment(id);

        if (appointment.getStatus() != AppointmentStatus.PENDING
                && appointment.getStatus() != AppointmentStatus.APPROVED) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only pending or approved appointments can be cancelled");
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);

        return appointmentRepository.save(appointment);
    }

    // Complete appointment
    public Appointment completeAppointment(Long id) {
        return changeStatus(id, AppointmentStatus.COMPLETED,
                AppointmentStatus.APPROVED);
    }

    // Find appointment or return 404
    private Appointment findAppointment(Long id) {

        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Appointment not found"));
    }

    // Change appointment status safely
    private Appointment changeStatus(
            Long id,
            AppointmentStatus newStatus,
            AppointmentStatus requiredStatus) {

        Appointment appointment = findAppointment(id);

        if (appointment.getStatus() != requiredStatus) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Appointment status cannot be changed from "
                            + appointment.getStatus()
            );
        }

        appointment.setStatus(newStatus);

        return appointmentRepository.save(appointment);
    }
}
