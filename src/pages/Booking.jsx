import { useEffect,useState } from "react";
import { Link,useNavigate,useParams } from "react-router-dom";
import { api,getUser } from "../services/api";

export default function Booking({kind="destination"}){
 const {id}=useParams();const navigate=useNavigate();
 const [item,setItem]=useState(null);const [date,setDate]=useState("");const [travellers,setTravellers]=useState(1);const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 useEffect(()=>{api(kind==="package"?"/packages":`/destinations/${id}`).then(data=>setItem(kind==="package"?data.find(p=>p.id===Number(id)):data)).catch(e=>setError(e.message));},[id,kind]);
 if(!getUser())return <main className="page-container"><h1>Login required</h1><p>Please login before booking a trip.</p><Link to="/login">Login</Link></main>;
 if(!item&&!error)return <main className="page-container"><p>Loading booking details...</p></main>;
 const price=Number(kind==="package"?item?.price:item?.price_from);
 const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{
  const payload={travel_date:date,travellers:Number(travellers)};
  if(kind==="package")payload.package_id=Number(id);else payload.destination_id=Number(id);
  const result=await api("/bookings",{method:"POST",body:JSON.stringify(payload)});
  navigate("/my-bookings",{state:{booking:result.booking}});
 }catch(err){setError(err.message);}finally{setBusy(false);}};
 return <main className="page-container" style={{maxWidth:650}}><h1>Book your trip</h1>
 {item&&<section className="simple-card"><h2>{item.name}{item.country?", "+item.country:""}</h2><p>{item.description}</p>{kind==="package"&&<p>Destination: {item.destination} · {item.duration}</p>}<strong>₹{price} per traveller</strong></section>}
 <form className="simple-card" onSubmit={submit}><label>Travel date</label><input type="date" min={new Date(Date.now()+86400000).toISOString().slice(0,10)} required value={date} onChange={e=>setDate(e.target.value)}/>
 <label>Number of travellers</label><input type="number" min="1" max="20" required value={travellers} onChange={e=>setTravellers(e.target.value)}/>
 {item&&<p>Estimated total: <strong>₹{(price*Number(travellers)).toLocaleString("en-IN")}</strong></p>}
 {error&&<p role="alert" style={{color:"crimson"}}>{error}</p>}<button disabled={busy||!item}>{busy?"Submitting...":"Confirm booking request"}</button></form></main>;
}
