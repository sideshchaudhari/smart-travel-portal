import { Navigate, Outlet } from "react-router-dom";
import { getUser } from "../services/api";

export default function ProtectedRoute(){
 const user=getUser();
 if(!user || user.role!=="admin")return <Navigate to="/admin-login" replace/>;
 return <Outlet/>;
}
