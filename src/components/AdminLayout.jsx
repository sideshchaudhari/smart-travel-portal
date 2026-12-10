import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearSession, getUser } from "../services/api";

export default function AdminLayout(){
 const navigate=useNavigate(); const user=getUser();
 const handleLogout=()=>{clearSession();navigate("/admin-login");};
 const menuItems=[
  {name:"Dashboard",path:"/admin",icon:"📊"},
  {name:"Manage Destinations",path:"/admin/destinations",icon:"🌍"},
  {name:"Manage Travel Packages",path:"/admin/packages",icon:"🧳"},
  {name:"Manage Categories",path:"/admin/categories",icon:"📁"},
  {name:"Manage Users",path:"/admin/users",icon:"👥"},
  {name:"All Bookings",path:"/admin/bookings",icon:"🧾"},
  {name:"Settings",path:"/admin/settings",icon:"⚙️"}
 ];
 return <div className="admin-layout"><aside className="admin-sidebar"><h2>TravelWorld</h2><p className="admin-sidebar-label">ADMIN PANEL</p><nav>
 {menuItems.map(item=><NavLink to={item.path} key={item.path} end={item.path==="/admin"} className={({isActive})=>isActive?"admin-menu-link active":"admin-menu-link"}><span>{item.icon}</span>{item.name}</NavLink>)}
 </nav><button className="admin-logout" onClick={handleLogout}>🚪 Logout</button></aside>
 <main className="admin-main"><header className="admin-topbar"><span>Administrator workspace</span><div className="admin-profile">👤 {user?.name||"Admin"}</div></header><div className="admin-content"><Outlet/></div></main></div>;
}
