import { useEffect, useState } from "react";
import { getAppointments, updateAppointmentStatus } from "../data/appointments";
export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]); const [error, setError] = useState("");
  async function load() { try { setAppointments(await getAppointments()); } catch (e) { setError(e.message); } }
  useEffect(() => { load(); }, []);
  async function change(id, status) { try { await updateAppointmentStatus(id, status); await load(); } catch (e) { setError(e.message); } }
  return <div className="appointments-page"><h1>Admin Dashboard</h1><p>Manage patient appointments</p>{error && <p>{error}</p>}{!appointments.length ? <p>No appointments available.</p> : <div className="appointments-container">{appointments.map(a => <div className="appointment-card" key={a.id}><h3>{a.doctor?.name}</h3><p>Patient: {a.patient?.name}</p><p>Email: {a.patient?.email}</p><p>Phone: {a.patient?.phone}</p><p>Date: {a.appointmentDate}</p><p>Time: {a.appointmentTime?.slice(0, 5)}</p><p>Status: <strong>{a.status}</strong></p>{a.status === "PENDING" && <div className="admin-actions"><button className="approve-btn" onClick={() => change(a.id, "Approved")}>Approve</button><button className="reject-btn" onClick={() => change(a.id, "Rejected")}>Reject</button></div>}</div>)}</div>}</div>;
}
