import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function CustomerLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const result = await api("/auth/login", { method: "POST", body: JSON.stringify(form) });
      if (result.user.role !== "customer") throw new Error("Please use the administrator login.");
      saveSession(result); navigate("/");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  return <main className="page-container" style={{ maxWidth: 520 }}>
    <h1>Customer Login</h1><p>Sign in to save places and manage your bookings.</p>
    <form className="simple-card" onSubmit={submit}>
      <label>Email address</label><input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <label>Password</label><input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      {error && <p role="alert" style={{color:"crimson"}}>{error}</p>}
      <button disabled={busy}>{busy ? "Signing in..." : "Login"}</button>
      <p>New here? <Link to="/register">Create an account</Link></p>
    </form>
  </main>;
}
