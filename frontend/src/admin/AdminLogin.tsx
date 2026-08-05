import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      await login(username, password);
      navigate("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#FDF6EC" }}>
      <form onSubmit={handleSubmit} className="contact-form-wrap" style={{ width: "100%", maxWidth: "22rem" }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.6rem", color: "#2C1810", textAlign: "center" }}>Admin Login</h2>
        <p style={{ textAlign: "center", color: "rgba(44,24,16,0.5)", fontSize: "0.85rem", marginBottom: "0.5rem" }}>Original Spices Admin Panel</p>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input className="form-input" value={username} onChange={e=>setUsername(e.target.value)} required autoFocus/>
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        </div>
        {error && <p className="error-msg">{error}</p>}
        <button type="submit" className="btn-submit" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
      </form>
    </div>
  );
}
