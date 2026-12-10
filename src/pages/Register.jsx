import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try { const result = await api("/auth/register", { method:"POST", body:JSON.stringify(form) }); saveSession(result); navigate("/"); }
    catch(err) { setError(err.message); } finally { setBusy(false); }
  };
  return <main className="page-container" style={{maxWidth:520}}>
    <h1>Create your account</h1><p>Join TravelWorld to save destinations and book trips.</p>
    <form className="simple-card" onSubmit={submit}>
      <label>Full name</label><input required maxLength="120" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <label>Email address</label><input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <label>Password (minimum 8 characters)</label><input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      {error && <p role="alert" style={{color:"crimson"}}>{error}</p>}
      <button disabled={busy}>{busy?"Creating account...":"Register"}</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  </main>;
}
