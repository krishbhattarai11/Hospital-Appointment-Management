
package com.carepoint.hospital.repository;

import com.carepoint.hospital.entity.Appointment;
import com.carepoint.hospital.entity.AppointmentStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    List<Appointment> findByPatient_Id(Long patientId);

    List<Appointment> findByDoctor_Id(Long doctorId);

    boolean existsByDoctor_IdAndAppointmentDateAndAppointmentTimeAndStatusNotIn(
            Long doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime,
            List<AppointmentStatus> statuses
    );
}
