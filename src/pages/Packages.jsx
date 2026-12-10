import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
export default function Packages(){
 const [items,setItems]=useState([]);const [error,setError]=useState("");
 useEffect(()=>{api("/packages").then(setItems).catch(e=>setError(e.message));},[]);
 return <main className="page-container"><h1>Tour Packages</h1><p>Choose your favourite travel package.</p>{error&&<p role="alert">{error}</p>}
 {!items.length&&!error&&<p>No packages available at the moment.</p>}
 <div className="destination-grid">{items.map(p=><article className="destination-card" key={p.id}><div className="card-content"><h2>{p.name}</h2><p>{p.destination}</p><p>{p.description}</p><p>Duration: {p.duration}</p><h3>₹{p.price}</h3><Link to={`/destinations/${p.destination_id}/book`}>Book package destination</Link></div></article>)}</div></main>;
}
