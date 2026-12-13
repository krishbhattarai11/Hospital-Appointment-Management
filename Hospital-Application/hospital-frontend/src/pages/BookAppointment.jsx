import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { getDoctor } from "../data/doctors";
import { getAppointments, saveAppointment } from "../data/appointments";
import { getCurrentUser } from "../data/auth";
import timeSlots from "../data/timeSlots";

function to24Hour(value) {
  const [clock, period] = value.split(" "); let [hour, minute] = clock.split(":").map(Number);
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
}
export default function BookAppointment() {
  const [params] = useSearchParams(); const navigate = useNavigate(); const doctorId = Number(params.get("doctorId"));
  const user = getCurrentUser(); const [doctor, setDoctor] = useState(null); const [date, setDate] = useState(""); const [selectedTime, setSelectedTime] = useState("");
  const [appointments, setAppointments] = useState([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  useEffect(() => { getDoctor(doctorId).then(setDoctor).catch(e => setError(e.message)); if (user) getAppointments().then(setAppointments).catch(e => setError(e.message)); }, [doctorId]);
  const bookedSlots = appointments.filter(a => a.doctor?.id === doctorId && a.appointmentDate === date && !["REJECTED", "CANCELLED"].includes(a.status)).map(a => a.appointmentTime?.slice(0, 5));
  async function handleSubmit(e) {
    e.preventDefault(); setError(""); if (!user || user.role !== "patient") return setError("Please log in with a patient account before booking.");
    setLoading(true);
    try {
      await saveAppointment({ patientId: user.id, doctorId, appointmentDate: date, appointmentTime: to24Hour(selectedTime), reason: "General consultation" });
      alert("Appointment booked successfully!"); navigate("/my-appointments");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  if (!doctor) return <div className="not-found"><h2>{error || "Loading doctor..."}</h2><Link to="/doctors">Back to Doctors</Link></div>;
  return <div className="booking-page"><div className="booking-heading"><h1>Book Your Appointment</h1><p>Schedule your consultation with our experienced doctors.</p></div><div className="booking-container"><div className="selected-doctor"><img src={doctor.image} alt={doctor.name} /><h2>{doctor.name}</h2><p>{doctor.specialization}</p><p>{doctor.experience} years of experience</p><h3>Rs. {doctor.consultationFee}</h3></div>
    <form onSubmit={handleSubmit} className="booking-form"><h2>Appointment Information</h2><p>Booking as: {user?.name || "Guest"}</p><label>Appointment Date</label><input type="date" min={new Date().toLocaleDateString("en-CA")} value={date} onChange={e => { setDate(e.target.value); setSelectedTime(""); }} required /><label>Available Time Slots</label><div className="time-slots">{timeSlots.map(time => { const booked = bookedSlots.includes(to24Hour(time).slice(0, 5)); return <button type="button" key={time} disabled={!date || booked || doctor.availability !== "Available"} className={selectedTime === time ? "time-slot selected" : "time-slot"} onClick={() => setSelectedTime(time)}>{time}{booked ? " (Booked)" : ""}</button>; })}</div>
    {error && <p role="alert">{error}</p>}{!user && <p>Please <Link to="/login">log in</Link> to book an appointment.</p>}<button type="submit" className="confirm-btn" disabled={loading || !selectedTime || !user}>{loading ? "Booking..." : "Confirm Appointment"}</button></form></div></div>;
}
