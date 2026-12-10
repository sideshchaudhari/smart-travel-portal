import { useEffect,useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { api,getUser } from "../services/api";
export default function Destinations(){
 const [items,setItems]=useState([]);const [search,setSearch]=useState("");const [error,setError]=useState("");const navigate=useNavigate();
 const load=()=>api("/destinations").then(setItems).catch(e=>setError(e.message));
 useEffect(()=>{load();},[]);
 const favorite=async id=>{if(!getUser()){navigate("/login");return;}try{await api(`/favorites/${id}`,{method:"POST"});window.alert("Added to your favourites!");}catch(e){setError(e.message);}};
 const shown=items.filter(d=>d.name.toLowerCase().includes(search.toLowerCase())||d.country.toLowerCase().includes(search.toLowerCase()));
 return <main className="page-container"><h1>Explore Destinations</h1><p>Discover beautiful places to visit.</p>
 <input type="search" placeholder="Search destination or country..." value={search} onChange={e=>setSearch(e.target.value)}/>
 {error&&<p role="alert">{error}</p>}{!items.length&&!error&&<p>No destinations available yet. Please check back soon.</p>}
 <div className="destination-grid">{shown.map(d=><article className="destination-card" key={d.id}>{d.image_url&&<img src={d.image_url} alt={d.name}/>}<div className="card-content"><h2>{d.name}</h2><p>{d.country}</p><p>{d.description}</p><h4>Starting from ₹{d.price_from}</h4><Link className="details-button" to={`/destinations/${d.id}`}>View Details</Link> <button onClick={()=>favorite(d.id)}>♡ Favourite</button></div></article>)}</div>
 </main>;
}
