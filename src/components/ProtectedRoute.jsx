import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  // Replace this with your real auth check (context, token validation, etc.)
  const isAuthenticated = Boolean(localStorage.getItem("currentCart"));

  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}

export default ProtectedRoute;
