import { Routes, Route, Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Packages from "./pages/Packages";
import Favorites from "./pages/Favorites";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminSection from "./pages/AdminSection";
import CustomerLogin from "./pages/CustomerLogin";
import Register from "./pages/Register";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import "./styles/global.css";

function PublicLayout(){return <><Header/><Outlet/><Footer/></>;}
export default function App(){
 return <Routes><Route element={<PublicLayout/>}>
  <Route path="/" element={<Home/>}/><Route path="/destinations" element={<Destinations/>}/>
  <Route path="/destinations/:id" element={<DestinationDetails/>}/><Route path="/destinations/:id/book" element={<Booking/>}/>
  <Route path="/packages" element={<Packages/>}/><Route path="/packages/:id/book" element={<Booking kind="package"/>}/>
  <Route path="/favorites" element={<Favorites/>}/><Route path="/my-bookings" element={<MyBookings/>}/>
  <Route path="/contact" element={<Contact/>}/><Route path="/login" element={<CustomerLogin/>}/><Route path="/register" element={<Register/>}/>
 </Route><Route path="/admin-login" element={<AdminLogin/>}/>
 <Route element={<ProtectedRoute/>}><Route path="/admin" element={<AdminLayout/>}><Route index element={<AdminDashboard/>}/>
 {["destinations","packages","categories","users","bookings","settings"].map(section=><Route key={section} path={section} element={<AdminSection section={section}/>}/>)}</Route></Route>
 <Route path="*" element={<h1>404 - Page Not Found</h1>}/></Routes>;
}
