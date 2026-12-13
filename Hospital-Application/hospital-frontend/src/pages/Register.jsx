import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../data/auth";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", gender: "", address: "" });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function handleSubmit(e) {
    e.preventDefault(); setError("");
    if (form.password.length < 6) return setError("Password must contain at least 6 characters.");
    if (form.password !== confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try { await registerUser(form); alert("Registration successful. Please log in."); navigate("/login"); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  return <div className="auth-page"><div className="auth-container"><h1>Create Account</h1><p>Register as a patient at CarePoint Hospital.</p>
    <form onSubmit={handleSubmit}><label>Full Name</label><input name="name" value={form.name} onChange={change} required />
      <label>Email Address</label><input name="email" type="email" value={form.email} onChange={change} required />
      <label>Phone Number</label><input name="phone" value={form.phone} onChange={change} required />
      <label>Password</label><input name="password" type="password" value={form.password} onChange={change} required minLength="6" />
      <label>Confirm Password</label><input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
      <label>Gender</label><select name="gender" value={form.gender} onChange={change}><option value="">Prefer not to say</option><option>Male</option><option>Female</option><option>Other</option></select>
      <label>Address</label><input name="address" value={form.address} onChange={change} />
      {error && <p role="alert">{error}</p>}<button disabled={loading}>{loading ? "Registering..." : "Register"}</button></form>
    <p>Already have an account? <Link to="/login">Login</Link></p></div></div>;
}
