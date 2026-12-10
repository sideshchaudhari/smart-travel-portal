import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, saveSession } from "../services/api";

export default function AdminLogin() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const navigate=useNavigate();
 const handleLogin=async e=>{e.preventDefault();setError("");setBusy(true);
  try{const result=await api("/auth/login",{method:"POST",body:JSON.stringify({email,password})});
   if(result.user.role!=="admin")throw new Error("This account does not have administrator access.");
   saveSession(result);navigate("/admin");
  }catch(err){setError(err.message);}finally{setBusy(false);}
 };
 return <div className="admin-login-page"><form className="admin-login-box" onSubmit={handleLogin}>
  <h1>Administrator Login</h1><p>Sign in with your administrator account.</p>
  <label>Email Address</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Admin email"/>
  <label>Password</label><input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
  {error&&<p className="login-error" role="alert">{error}</p>}
  <button type="submit" disabled={busy}>{busy?"Signing in...":"Login to Dashboard"}</button>
 </form></div>;
}
