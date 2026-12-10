import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (result.user.role !== "admin") {
        throw new Error("This account does not have administrator access.");
      }
      saveSession(result);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page admin-auth">
      <section className="auth-shell">
        <div className="auth-visual admin-visual">
          <Link to="/" className="auth-brand">TravelWorld<span>.</span></Link>
          <div className="auth-visual-copy">
            <span className="auth-eyebrow">TRAVELWORLD CONTROL CENTRE</span>
            <h1>Everything you need to manage the journey.</h1>
            <p>Manage destinations, packages, customer accounts and bookings from your secure administration workspace.</p>
          </div>
          <div className="admin-security-note"><span className="security-dot" /> Secure administrator access</div>
        </div>
        <div className="auth-form-panel">
          <div className="auth-form-content">
            <span className="auth-kicker admin-kicker">ADMINISTRATOR PORTAL</span>
            <h2>Welcome back, Admin</h2>
            <p className="auth-subtitle">Sign in with your authorised administrator credentials.</p>
            <form onSubmit={handleLogin} className="auth-form">
              <label htmlFor="admin-email">Admin email address</label>
              <input id="admin-email" type="email" autoComplete="username" placeholder="admin@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
              <label htmlFor="admin-password">Password</label>
              <input id="admin-password" type="password" autoComplete="current-password" placeholder="Enter your password" required value={password} onChange={e => setPassword(e.target.value)} />
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="auth-submit admin-submit" type="submit" disabled={busy}>{busy ? "Verifying access..." : "Sign in to dashboard"}</button>
            </form>
            <div className="auth-admin-info"><span aria-hidden="true">◆</span><p>This portal is restricted to authorised administrators. Customer accounts cannot access the dashboard.</p></div>
            <p className="auth-switch admin-switch">Looking to book a trip? <Link to="/login">Customer login</Link></p>
            <Link className="auth-back-link" to="/">← Back to website</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
