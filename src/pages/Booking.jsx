import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, getUser } from "../services/api";

export default function Booking() {
  const { id } = useParams(); const navigate = useNavigate();
  const [destination,setDestination] = useState(null);
  const [date,setDate] = useState(""); const [travellers,setTravellers] = useState(1);
  const [error,setError] = useState(""); const [busy,setBusy] = useState(false);
  useEffect(()=>{ api(`/destinations/${id}`).then(setDestination).catch(e=>setError(e.message)); },[id]);
  if (!getUser()) return <main className="page-container"><h1>Login required</h1><p>Please login before booking a trip.</p><Link to="/login">Login</Link></main>;
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try { const result = await api("/bookings",{method:"POST",body:JSON.stringify({destination_id:Number(id),travel_date:date,travellers:Number(travellers)})});
      navigate("/my-bookings",{state:{booking:result.booking}});
    } catch(err){setError(err.message);} finally{setBusy(false);}
  };
  return <main className="page-container" style={{maxWidth:650}}>
    <h1>Book your trip</h1>{destination && <section className="simple-card"><h2>{destination.name}, {destination.country}</h2><p>{destination.description}</p><strong>₹{destination.price_from} per traveller</strong></section>}
    <form className="simple-card" onSubmit={submit}>
      <label>Travel date</label><input type="date" min={new Date(Date.now()+86400000).toISOString().slice(0,10)} required value={date} onChange={e=>setDate(e.target.value)}/>
      <label>Number of travellers</label><input type="number" min="1" max="20" required value={travellers} onChange={e=>setTravellers(e.target.value)}/>
      {destination && <p>Estimated total: <strong>₹{(Number(destination.price_from)*Number(travellers)).toLocaleString("en-IN")}</strong></p>}
      {error && <p role="alert" style={{color:"crimson"}}>{error}</p>}
      <button disabled={busy || !destination}>{busy?"Submitting...":"Confirm booking request"}</button>
    </form>
  </main>;
}
