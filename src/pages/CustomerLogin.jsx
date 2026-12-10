import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function CustomerLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });
      if (result.user.role !== "customer") {
        throw new Error("This account is not a customer account. Please use Admin Login.");
      }
      saveSession(result);
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page customer-auth">
      <section className="auth-shell">
        <div className="auth-visual customer-visual">
          <Link to="/" className="auth-brand">TravelWorld<span>.</span></Link>
          <div className="auth-visual-copy">
            <span className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Find your place in the world.</h1>
            <p>Discover memorable destinations, save your favourites and keep every trip organised in one place.</p>
          </div>
          <div className="auth-visual-footer">Discover more. Travel better.</div>
        </div>
        <div className="auth-form-panel">
          <div className="auth-form-content">
            <span className="auth-kicker">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p className="auth-subtitle">Enter your details to continue planning your next getaway.</p>
            <form onSubmit={submit} className="auth-form">
              <label htmlFor="customer-email">Email address</label>
              <input id="customer-email" type="email" autoComplete="email" placeholder="you@example.com" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <div className="auth-label-row">
                <label htmlFor="customer-password">Password</label>
              </div>
              <input id="customer-password" type="password" autoComplete="current-password" placeholder="Enter your password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="auth-submit customer-submit" type="submit" disabled={busy}>{busy ? "Signing you in..." : "Sign in"}</button>
            </form>
            <p className="auth-switch">New to TravelWorld? <Link to="/register">Create an account</Link></p>
            <div className="auth-divider"><span>OR</span></div>
            <Link className="auth-admin-link" to="/admin-login">Sign in as an administrator <span aria-hidden="true">→</span></Link>
            <Link className="auth-back-link" to="/">← Back to website</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
