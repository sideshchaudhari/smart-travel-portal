import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api("/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      saveSession(result);
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to create your account. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page register-auth">
      <section className="auth-shell register-shell">
        <div className="auth-visual register-visual">
          <Link to="/" className="auth-brand">TravelWorld<span>.</span></Link>
          <div className="auth-visual-copy">
            <span className="auth-eyebrow">A WORLD OF POSSIBILITIES</span>
            <h1>Your next adventure is closer than you think.</h1>
            <p>Create your account to discover inspiring places, save your favourite destinations and organise your trips with ease.</p>
          </div>
          <div className="auth-visual-footer">One account. Endless places to explore.</div>
        </div>

        <div className="auth-form-panel register-form-panel">
          <div className="auth-form-content">
            <span className="auth-kicker">JOIN TRAVELWORLD</span>
            <h2>Create your account</h2>
            <p className="auth-subtitle">Sign up in a moment and start planning journeys worth remembering.</p>

            <form onSubmit={submit} className="auth-form">
              <label htmlFor="register-name">Full name</label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                maxLength="120"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />

              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />

              <label htmlFor="register-password">Create password</label>
              <input
                id="register-password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                minLength="8"
                required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
              <p className="register-password-hint">Use at least 8 characters for your password.</p>

              {error && <p className="auth-error" role="alert">{error}</p>}

              <button className="auth-submit customer-submit" type="submit" disabled={busy}>
                {busy ? "Creating your account..." : "Create account"}
              </button>
            </form>

            <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
            <Link className="auth-back-link" to="/">← Back to website</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
