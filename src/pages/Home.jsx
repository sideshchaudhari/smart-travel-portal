import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

const categories=[{name:"Beach",icon:"🏖️"},{name:"Mountain",icon:"🏔️"},{name:"Heritage",icon:"🏰"},{name:"Adventure",icon:"🧗"}];
export default function Home(){
 const [destinations,setDestinations]=useState([]);const [packages,setPackages]=useState([]);
 useEffect(()=>{api("/destinations").then(setDestinations).catch(()=>{});api("/packages").then(setPackages).catch(()=>{});},[]);
 return <div className="home-page">
 <section className="travel-hero"><div className="hero-content"><p className="hero-tag">EXPLORE THE WORLD</p><h1>Discover Your<br/>Beautiful Journey</h1><p>Explore amazing destinations, find exciting travel packages and make unforgettable memories.</p><Link to="/destinations" className="hero-button">Explore Destinations</Link></div></section>
 <section className="summary-section"><div className="summary-card"><h2>{destinations.length}</h2><p>Destinations</p></div><div className="summary-card"><h2>{packages.length}</h2><p>Travel Packages</p></div><div className="summary-card"><h2>{categories.length}</h2><p>Travel Categories</p></div></section>
 <section className="home-section"><div className="section-heading"><div><h2>Featured Destinations</h2><p>Explore popular places.</p></div><Link to="/destinations">View All</Link></div>
 <div className="home-card-grid">{destinations.slice(0,3).map(d=><article className="home-card" key={d.id}>{d.image_url&&<img src={d.image_url} alt={d.name}/>}<div className="home-card-content"><h3>{d.name}</h3><p>{d.description}</p><h4>Starting ₹{d.price_from}</h4><Link to={`/destinations/${d.id}`}>View Details</Link></div></article>)}</div></section>
 <section className="category-section"><h2>Explore By Category</h2><p>Choose the type of experience you love.</p><div className="category-grid">{categories.map(c=><Link to="/destinations" className="category-card" key={c.name}><span>{c.icon}</span><h3>{c.name}</h3></Link>)}</div></section>
 <section className="home-section"><div className="section-heading"><div><h2>Popular Travel Packages</h2><p>Find a package for your next holiday.</p></div><Link to="/packages">View All</Link></div>
 <div className="home-card-grid">{packages.slice(0,3).map(p=><article className="home-card" key={p.id}><div className="home-card-content"><h3>{p.name}</h3><p>{p.description}</p><h4>₹{p.price}</h4><Link to={`/packages/${p.id}/book`}>Book Package</Link></div></article>)}</div></section>
 <section className="promo-section"><div><p>PLAN YOUR NEXT ADVENTURE</p><h2>Your Journey Starts Here!</h2><p>Find your favourite destination and start planning your next memorable trip.</p><Link to="/contact" className="hero-button">Contact Us</Link></div></section>
 <section className="quick-links"><h2>Explore TravelWorld</h2><Link to="/destinations">Destinations</Link><Link to="/packages">Packages</Link><Link to="/favorites">My Favorites</Link><Link to="/my-bookings">My Bookings</Link><Link to="/contact">Contact Us</Link></section>
 </div>;
}
