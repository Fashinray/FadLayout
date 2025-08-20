// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = true; 

  if (!isAuthenticated) {
    // user is not logged in => redirect to /login
    return <Navigate to="/login" replace />;
  }

  // user is logged in => render the children (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;
