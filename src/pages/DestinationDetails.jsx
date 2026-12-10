import { useEffect,useState } from "react";
import { Link,useNavigate,useParams } from "react-router-dom";
import { api,getUser } from "../services/api";
export default function DestinationDetails(){
 const {id}=useParams();const [destination,setDestination]=useState(null);const [error,setError]=useState("");const navigate=useNavigate();
 useEffect(()=>{api(`/destinations/${id}`).then(setDestination).catch(e=>setError(e.message));},[id]);
 if(error)return <main className="page-container"><h1>Destination Not Found</h1><p>{error}</p><Link to="/destinations">Back to Destinations</Link></main>;
 if(!destination)return <main className="page-container"><p>Loading destination...</p></main>;
 const favorite=async()=>{if(!getUser()){navigate("/login");return;}try{await api(`/favorites/${destination.id}`,{method:"POST"});window.alert("Added to favourites!");}catch(e){setError(e.message);}};
 return <main className="page-container details-page"><h1>{destination.name}, {destination.country}</h1>
 {destination.image_url&&<img src={destination.image_url} alt={destination.name} className="details-image"/>}
 <h2>About Destination</h2><p>{destination.description}</p><h2>Starting Price</h2><p>₹{destination.price_from} per traveller</p>
 <button onClick={favorite}>♡ Add to favourites</button> <Link className="details-button" to={`/destinations/${destination.id}/book`}>Book this destination</Link>
 <p><Link to="/destinations">Back to Destinations</Link></p></main>;
}
