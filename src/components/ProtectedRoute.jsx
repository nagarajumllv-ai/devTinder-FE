import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute(){
    const user = useSelector(store=>store.user);
    return user ? <Outlet /> : <Navigate to="/login" replace />
}