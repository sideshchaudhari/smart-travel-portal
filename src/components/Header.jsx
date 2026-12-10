import { Link, useNavigate } from "react-router-dom";
import { clearSession, getUser } from "../services/api";

export default function Header() {
  const user = getUser();
  const navigate = useNavigate();

  const logout = () => {
    clearSession();
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="header">
      <Link to="/" className="logo">TravelWorld<span>.</span></Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/my-bookings">My Bookings</Link>
        <Link to="/contact">Contact</Link>

        {user?.role === "customer" ? (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : user?.role === "admin" ? (
          <>
            <Link to="/admin">Admin Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Customer Login</Link>
            <Link to="/admin-login">Admin Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}
