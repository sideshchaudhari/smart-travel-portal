import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

export default function AdminDashboard(){
 const [stats,setStats]=useState(null); const [bookings,setBookings]=useState([]); const [error,setError]=useState("");
 useEffect(()=>{Promise.all([api("/admin/overview"),api("/admin/bookings")]).then(([a,b])=>{setStats(a);setBookings(b.slice(0,6));}).catch(e=>setError(e.message));},[]);
 if(error)return <section className="admin-panel"><h1>Dashboard</h1><p role="alert">{error}</p></section>;
 const cards=stats?[["Registered customers",stats.users],["Destinations",stats.destinations],["Packages",stats.packages],["Total bookings",stats.bookings],["Confirmed revenue",`₹${stats.revenue.toLocaleString("en-IN")}`]]:[];
 return <div><div className="admin-page-heading"><div><h1>Dashboard Overview</h1><p>Live information from your travel portal database.</p></div></div>
 <div className="admin-summary-grid">{cards.map(([label,value])=><div className="admin-summary-card" key={label}><div><p>{label}</p><h2>{value}</h2></div></div>)}</div>
 <section className="admin-panel"><div className="admin-panel-heading"><h2>Recent Bookings</h2><Link to="/admin/bookings">View all</Link></div>
 <div className="admin-table-wrapper"><table><thead><tr><th>Booking ID</th><th>Customer</th><th>Destination / Package</th><th>Travel date</th><th>Total</th><th>Status</th></tr></thead><tbody>
 {bookings.map(b=><tr key={b.id}><td>{b.booking_code}</td><td>{b.customer_name}<br/>{b.customer_email}</td><td>{b.destination||b.package}</td><td>{b.travel_date}</td><td>₹{b.total_amount.toLocaleString("en-IN")}</td><td>{b.status}</td></tr>)}
 {!bookings.length&&<tr><td colSpan="6">No bookings yet.</td></tr>}</tbody></table></div></section></div>;
}
