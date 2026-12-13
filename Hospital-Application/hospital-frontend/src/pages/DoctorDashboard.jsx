import { useEffect, useState } from "react";
import { getDoctorAppointments, updateAppointmentStatus } from "../data/appointments";
import { getCurrentUser } from "../data/auth";
import { getDoctor } from "../data/doctors";
export default function DoctorDashboard() {
  const user = getCurrentUser(); const [doctor, setDoctor] = useState(null); const [appointments, setAppointments] = useState([]); const [error, setError] = useState("");
  async function load() { try { setAppointments(await getDoctorAppointments(user.id)); } catch (e) { setError(e.message); } }
  useEffect(() => { getDoctor(user.id).then(setDoctor).catch(e => setError(e.message)); load(); }, []);
  async function complete(id) { try { await updateAppointmentStatus(id, "Completed"); await load(); } catch (e) { setError(e.message); } }
  return <div className="appointments-page"><h1>Doctor Dashboard</h1><h2>Welcome, {doctor?.name || user.name}</h2><p>Specialization: {doctor?.specialization || ""}</p><h3>My Appointments</h3>{error && <p>{error}</p>}{!appointments.length ? <p>No appointments found.</p> : <div className="appointments-container">{appointments.map(a => <div className="appointment-card" key={a.id}><h3>{a.patient?.name}</h3><p>Email: {a.patient?.email}</p><p>Phone: {a.patient?.phone}</p><p>Date: {a.appointmentDate}</p><p>Time: {a.appointmentTime?.slice(0, 5)}</p><p>Status: <strong>{a.status}</strong></p>{a.status === "APPROVED" && <button className="approve-btn" onClick={() => complete(a.id)}>Mark as Completed</button>}</div>)}</div>}</div>;
}
