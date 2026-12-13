import { apiRequest } from "./api";

export function getAppointments() { return apiRequest("/appointments"); }
export function getPatientAppointments(patientId) { return apiRequest(`/appointments/patient/${patientId}`); }
export function getDoctorAppointments(doctorId) { return apiRequest(`/appointments/doctor/${doctorId}`); }
export function saveAppointment(appointment) {
  return apiRequest("/appointments", { method: "POST", body: JSON.stringify(appointment) });
}
export function updateAppointmentStatus(id, status) {
  const actions = { Approved: "approve", Rejected: "reject", Cancelled: "cancel", Completed: "complete" };
  return apiRequest(`/appointments/${id}/${actions[status]}`, { method: "PUT" });
}
