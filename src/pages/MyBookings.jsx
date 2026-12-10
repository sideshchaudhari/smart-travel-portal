import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api, getUser } from "../services/api";

export default function MyBookings(){
 const [items,setItems]=useState([]); const [error,setError]=useState("");
 const location=useLocation(); const [notice,setNotice]=useState(location.state?.booking||null);
 const load=()=>api("/bookings/mine").then(setItems).catch(e=>setError(e.message));
 useEffect(()=>{if(getUser())load();},[]);
 const cancel=async id=>{if(!window.confirm("Cancel this booking?"))return;try{await api(`/bookings/${id}/cancel`,{method:"PATCH"});load();}catch(e){setError(e.message);}};
 if(!getUser())return <main className="page-container"><h1>Login required</h1><Link to="/login">Login</Link></main>;
 return <main className="page-container"><h1>My Bookings</h1>
 {notice&&<section className="simple-card"><h2>Booking request submitted!</h2><p>Booking ID: <strong>{notice.booking_code}</strong></p><p>Status: {notice.status}</p></section>}
 {error&&<p role="alert" style={{color:"crimson"}}>{error}</p>}
 {!items.length&&!error&&<p>No bookings yet. <Link to="/destinations">Explore destinations</Link></p>}
 {items.map(b=><article className="simple-card" key={b.id} style={{marginBottom:16}}><h2>{b.destination||b.package}</h2><p>Booking ID: {b.booking_code}</p><p>Travel date: {b.travel_date} · Travellers: {b.travellers}</p><p>Total: ₹{b.total_amount.toLocaleString("en-IN")}</p><p>Status: <strong>{b.status}</strong></p>{["Pending","Confirmed"].includes(b.status)&&<button onClick={()=>cancel(b.id)}>Cancel booking</button>}</article>)}
 </main>;
}
