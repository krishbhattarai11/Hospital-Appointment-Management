import { useEffect, useState } from "react";
import { getPatientAppointments, updateAppointmentStatus } from "../data/appointments";
import { getCurrentUser } from "../data/auth";
export default function MyAppointments() {
  const user = getCurrentUser(); const [appointments, setAppointments] = useState([]); const [error, setError] = useState("");
  async function load() { try { setAppointments(await getPatientAppointments(user.id)); } catch (e) { setError(e.message); } }
  useEffect(() => { load(); }, []);
  async function cancel(id) { if (!window.confirm("Are you sure you want to cancel this appointment?")) return; try { await updateAppointmentStatus(id, "Cancelled"); await load(); } catch (e) { setError(e.message); } }
  return <div className="appointments-page"><h1>My Appointments</h1>{error && <p>{error}</p>}{!appointments.length ? <p>No appointments booked yet.</p> : <div className="appointments-container">{appointments.map(a => <div className="appointment-card" key={a.id}><h3>{a.doctor?.name}</h3><p>Specialization: {a.doctor?.specialization}</p><p>Patient: {a.patient?.name}</p><p>Date: {a.appointmentDate}</p><p>Time: {a.appointmentTime?.slice(0, 5)}</p><p>Status: <strong>{a.status}</strong></p>{["PENDING", "APPROVED"].includes(a.status) && <button className="cancel-btn" onClick={() => cancel(a.id)}>Cancel Appointment</button>}</div>)}</div>}</div>;
}
