import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, getUser } from "../services/api";

export default function Favorites(){
 const [items,setItems]=useState([]); const [error,setError]=useState("");
 const load=()=>api("/favorites").then(setItems).catch(e=>setError(e.message));
 useEffect(()=>{if(getUser())load();},[]);
 const remove=async id=>{try{await api(`/favorites/${id}`,{method:"DELETE"});load();}catch(e){setError(e.message);}};
 if(!getUser())return <main className="page-container"><h1>My Favorites</h1><p>Login to save your favourite destinations.</p><Link to="/login">Login</Link></main>;
 return <main className="page-container"><h1>My Favorites</h1>{error&&<p role="alert">{error}</p>}
 {!items.length&&!error&&<p>No favourites saved yet. <Link to="/destinations">Explore destinations</Link></p>}
 <div className="destination-grid">{items.map(d=><article className="destination-card" key={d.id}>{d.image_url&&<img src={d.image_url} alt={d.name}/>}<div className="card-content"><h2>{d.name}</h2><p>{d.description}</p><p>Starting ₹{d.price_from}</p><Link to={`/destinations/${d.id}`}>Details</Link> <button onClick={()=>remove(d.id)}>Remove</button></div></article>)}</div></main>;
}
