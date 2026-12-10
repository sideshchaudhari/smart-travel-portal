import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function AdminSection({section}){
 const [rows,setRows]=useState([]); const [categories,setCategories]=useState([]); const [destinations,setDestinations]=useState([]);
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const titles={destinations:"Manage Destinations",packages:"Manage Travel Packages",categories:"Manage Categories",users:"Registered Customers",bookings:"All Bookings",settings:"Admin Settings"};
 const load=async()=>{setError("");try{
  if(section==="destinations")setRows(await api("/admin/destinations"));
  else if(section==="packages")setRows(await api("/admin/packages"));
  else if(section==="categories")setRows(await api("/categories"));
  else if(section==="users")setRows(await api("/admin/users"));
  else if(section==="bookings")setRows(await api("/admin/bookings"));
  setCategories(await api("/categories"));setDestinations(await api("/admin/destinations"));
 }catch(e){setError(e.message);}};
 useEffect(()=>{load();},[section]);
 const create=async()=>{
  try{
   if(section==="categories"){const name=window.prompt("Category name?");if(!name)return;await api("/admin/categories",{method:"POST",body:JSON.stringify({name})});}
   if(section==="destinations"){
    const name=window.prompt("Destination name?");if(!name)return;
    const country=window.prompt("Country?","India")||"India";
    const price_from=Number(window.prompt("Price per traveller (INR)?","10000"));if(!Number.isFinite(price_from)||price_from<0)throw new Error("Enter a valid price.");
    const description=window.prompt("Short description?","Explore this beautiful destination.")||"";
    const image_url=window.prompt("Image URL?","")||"";
    const category_name=window.prompt("Category name (Beach, Mountain, Heritage, Nature, Adventure)?","Nature");
    const category=categories.find(c=>c.name.toLowerCase()===String(category_name).toLowerCase());
    await api("/admin/destinations",{method:"POST",body:JSON.stringify({name,country,price_from,description,image_url,category_id:category?.id||null})});
   }
   if(section==="packages"){
    const name=window.prompt("Package name?");if(!name)return;
    const destination_id=Number(window.prompt("Destination ID? Available: "+destinations.map(d=>d.id+"="+d.name).join(", ")));
    const price=Number(window.prompt("Package price (INR)?","9999"));
    const duration=window.prompt("Duration?","4 Days")||"";
    const description=window.prompt("Description?","")||"";
    await api("/admin/packages",{method:"POST",body:JSON.stringify({name,destination_id,price,duration,description})});
   }
   await load();
  }catch(e){setError(e.message);}
 };
 const edit=async row=>{
  try{
   if(section==="destinations"){
    const name=window.prompt("Destination name",row.name);if(name===null)return;
    const price_from=Number(window.prompt("Price per traveller",row.price_from));
    const status=window.prompt("Status: Active or Inactive",row.status);if(!status)return;
    await api(`/admin/destinations/${row.id}`,{method:"PATCH",body:JSON.stringify({name,price_from,status})});
   }else if(section==="packages"){
    const name=window.prompt("Package name",row.name);if(name===null)return;
    const price=Number(window.prompt("Price",row.price));const status=window.prompt("Status: Available or Unavailable",row.status);
    await api(`/admin/packages/${row.id}`,{method:"PATCH",body:JSON.stringify({name,price,status})});
   }else if(section==="bookings"){
    const status=window.prompt("Set status: Pending, Confirmed, Rejected, Cancelled or Completed",row.status);if(!status)return;
    await api(`/admin/bookings/${row.id}`,{method:"PATCH",body:JSON.stringify({status})});
   }
   await load();
  }catch(e){setError(e.message);}
 };
 const remove=async row=>{if(!window.confirm("Delete or archive this record?"))return;try{await api(`/admin/${section}/${row.id}`,{method:"DELETE"});await load();}catch(e){setError(e.message);}};
 const columns=section==="destinations"?["ID","Name","Country","Category","Price","Status","Actions"]:
 section==="packages"?["ID","Package","Destination","Duration","Price","Status","Actions"]:
 section==="categories"?["ID","Category"]:
 section==="users"?["ID","Name","Email","Role","Registered"]:
 section==="bookings"?["Booking ID","Customer","Email","Destination / Package","Travel date","Travellers","Total","Status","Action"]:[];
 return <section className="admin-panel"><div className="admin-page-heading"><div><h1>{titles[section]||"Admin"}</h1><p>Manage live records stored in MySQL.</p></div>
 {["destinations","packages","categories"].includes(section)&&<button onClick={create}>+ Add {section.slice(0,-1)}</button>}</div>
 {error&&<p role="alert" style={{color:"crimson"}}>{error}</p>}
 {section==="settings"&&<p>Admin accounts are created securely using the backend CLI command. Public registration cannot create administrator accounts.</p>}
 {section!=="settings"&&<div className="admin-table-wrapper"><table><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>
 {rows.map(row=><tr key={row.id}>
 {section==="destinations"&&<>{[row.id,row.name,row.country,row.category||"—",`₹${row.price_from}`,row.status].map((v,i)=><td key={i}>{v}</td>)}<td><button onClick={()=>edit(row)}>Edit</button> <button onClick={()=>remove(row)}>Delete</button></td></>}
 {section==="packages"&&<>{[row.id,row.name,row.destination,row.duration,`₹${row.price}`,row.status].map((v,i)=><td key={i}>{v}</td>)}<td><button onClick={()=>edit(row)}>Edit</button> <button onClick={()=>remove(row)}>Delete</button></td></>}
 {section==="categories"&&<><td>{row.id}</td><td>{row.name}</td></>}
 {section==="users"&&<><td>{row.id}</td><td>{row.name}</td><td>{row.email}</td><td>{row.role}</td><td>{new Date(row.created_at).toLocaleDateString()}</td></>}
 {section==="bookings"&&<><td>{row.booking_code}</td><td>{row.customer_name}</td><td>{row.customer_email}</td><td>{row.destination||row.package}</td><td>{row.travel_date}</td><td>{row.travellers}</td><td>₹{row.total_amount.toLocaleString("en-IN")}</td><td>{row.status}</td><td><button onClick={()=>edit(row)}>Update status</button></td></>}
 </tr>)}
 {!rows.length&&<tr><td colSpan={columns.length}>No records found.</td></tr>}
 </tbody></table></div>}
 </section>;
}
