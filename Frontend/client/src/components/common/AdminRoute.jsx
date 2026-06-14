import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/index.js";

export default function AdminRoute() {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}