
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
    return (
        <div className="doctor-card">

            <img
                src={doctor.image}
                alt={doctor.name}
                className="doctor-image"
            />

            <div className="doctor-info">

                <h3>{doctor.name}</h3>

                <p className="doctor-specialization">
                    {doctor.specialization}
                </p>

                <p>
                    Experience: {doctor.experience} years
                </p>

                <p className={
                    doctor.availability === "Available"
                        ? "available"
                        : "unavailable"
                }>
                    {doctor.availability}
                </p>

                <div className="doctor-buttons">

                    <Link
                        to={`/doctors/${doctor.id}`}
                        className="view-btn"
                    >
                        View Profile
                    </Link>

                    <Link
                        to={`/book-appointment?doctorId=${doctor.id}`}
                        className="book-btn"
                    >
                        Book Appointment
                    </Link>

                </div>

            </div>

        </div>
    );
}
