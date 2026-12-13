import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../data/auth";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const user = await loginUser(email, password);
      navigate(user.role === "patient" ? "/" : user.role === "doctor" ? "/doctor-dashboard" : "/admin-appointments");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  return <div className="auth-page"><div className="auth-container"><h1>Welcome Back</h1><p>Login to your CarePoint Hospital account.</p>
    <form onSubmit={handleSubmit}><label>Email Address</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      {error && <p role="alert">{error}</p>}<button disabled={loading}>{loading ? "Logging in..." : "Login"}</button></form>
    <p>Don't have an account? <Link to="/register">Register</Link></p></div></div>;
}
