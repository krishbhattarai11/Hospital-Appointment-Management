import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDoctor } from "../data/doctors";

export default function DoctorProfile() {
  const { id } = useParams(); const [doctor, setDoctor] = useState(null); const [error, setError] = useState("");
  useEffect(() => { getDoctor(id).then(setDoctor).catch(e => setError(e.message)); }, [id]);
  if (error) return <div className="not-found"><h2>{error}</h2><Link to="/doctors">Back to Doctors</Link></div>;
  if (!doctor) return <div className="not-found">Loading doctor...</div>;
  return <div className="profile-page"><div className="profile-card"><img src={doctor.image} alt={doctor.name} className="profile-image" /><div className="profile-details"><p className="section-tag">DOCTOR PROFILE</p><h1>{doctor.name}</h1><h3>{doctor.specialization}</h3><p>{doctor.qualification}</p><div className="profile-info"><div><strong>Experience</strong><p>{doctor.experience} years</p></div><div><strong>Consultation Fee</strong><p>Rs. {doctor.consultationFee}</p></div><div><strong>Availability</strong><p>{doctor.availability}</p></div></div><h3>About the Doctor</h3><p className="doctor-about">{doctor.about}</p><div className="profile-buttons"><Link to={`/book-appointment?doctorId=${doctor.id}`} className="book-btn">Book Appointment</Link><Link to="/doctors" className="view-btn">Back to Doctors</Link></div></div></div></div>;
}
