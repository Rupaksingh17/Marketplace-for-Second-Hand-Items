import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Register({ onSuccess, onSwitchToLogin }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError("");
    if (!name || !email || !password) {
      setError("Please fill in name, email, and password.");
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password, location);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-wrap">
      <div className="form-card">
        <h2>Create an account</h2>
        <div className="sub">Join SastaHUB to buy and sell.</div>

        <div className="field">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Choose a password" />
        </div>
        <div className="field">
          <label>Location</label>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Kolar Road, Bhopal" />
        </div>

        {error && <div style={{ color: "var(--brick)", fontSize: "13px", marginBottom: "14px" }}>{error}</div>}

        <div className="btn-row">
          <button className="btn btn-brick" onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating…" : "Create account"}
          </button>
          <button className="btn btn-outline" onClick={onSwitchToLogin}>Already have an account? Log in</button>
        </div>
      </div>
    </div>
  );
}

export default Register;