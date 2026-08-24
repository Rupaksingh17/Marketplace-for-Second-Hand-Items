import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Login({ onSuccess, onSwitchToRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError("");
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-wrap">
      <div className="form-card">
        <h2>Log in</h2>
        <div className="sub">Welcome back to SastaHUB.</div>

        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
        </div>

        {error && <div style={{ color: "var(--brick)", fontSize: "13px", marginBottom: "14px" }}>{error}</div>}

        <div className="btn-row">
          <button className="btn btn-brick" onClick={handleSubmit} disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </button>
          <button className="btn btn-outline" onClick={onSwitchToRegister}>Create an account</button>
        </div>
      </div>
    </div>
  );
}

export default Login;