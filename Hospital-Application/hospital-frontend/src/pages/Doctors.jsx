import { useEffect, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import { getDoctors } from "../data/doctors";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]); const [search, setSearch] = useState(""); const [specialization, setSpecialization] = useState("All"); const [error, setError] = useState("");
  useEffect(() => { getDoctors().then(setDoctors).catch(e => setError(e.message)); }, []);
  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) && (specialization === "All" || d.specialization === specialization));
  return <div className="doctors-page"><div className="doctors-heading"><h1>Find Your Doctor</h1><p>Choose from our experienced medical professionals.</p></div>
    <div className="doctor-filters"><input placeholder="Search doctors by name..." value={search} onChange={e => setSearch(e.target.value)} /><select value={specialization} onChange={e => setSpecialization(e.target.value)}><option>All</option><option>Cardiologist</option><option>Dermatologist</option><option>Neurologist</option><option>Pediatrician</option></select></div>
    {error && <p>{error}. Make sure the backend is running.</p>}<div className="doctors-container">{filtered.length ? filtered.map(d => <DoctorCard key={d.id} doctor={d} />) : !error && <p>No doctors found.</p>}</div></div>;
}
