import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const isAdminLoggedIn = localStorage.getItem("adminLogin");

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin-login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;