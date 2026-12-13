import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCurrentUser, logoutUser } from "../data/auth";

export default function Navbar() {
    const navigate = useNavigate();
    const [user, setUser] = useState(getCurrentUser());

    useEffect(() => {
    function updateUser() {
        setUser(getCurrentUser());
    }

    window.addEventListener("authChange", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
        window.removeEventListener("authChange", updateUser);
        window.removeEventListener("storage", updateUser);
    };
}, []);

    function handleLogout() {
        logoutUser();
        setUser(null);
        navigate("/login");
    }

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                CarePoint
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/doctors">Doctors</Link>

                {user?.role === "patient" && (
                    <Link to="/my-appointments">My Appointments</Link>
                )}

                {user?.role === "doctor" && (
                    <Link to="/doctor-dashboard">Dashboard</Link>
                )}

                {user?.role === "admin" && (
                    <Link to="/admin-appointments">Admin Dashboard</Link>
                )}

                {!user ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <span>Welcome, {user.name}</span>
                        <button onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </nav>
    );
}