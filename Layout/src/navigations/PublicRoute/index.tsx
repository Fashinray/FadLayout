// src/routes/PublicRoute.tsx
import { Navigate, Outlet } from "react-router-dom";


const PublicRoute = () => {
  const isAuthenticated = true

  if (isAuthenticated) {
    // user already logged in => prevent access to login/register
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
