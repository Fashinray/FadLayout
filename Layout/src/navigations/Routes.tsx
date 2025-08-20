import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Registration";
import Home from "../pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import MainLayout from "./Layout";
import Products from "../pages/Products";


export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout  showNavbar={true} showFooter={true} />,
        children: [
          { path: "/home", element: <Home /> },
         
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout showSidebar={true} showFooter={true} />,
        children: [
          { path: "/products", element: <Products /> },
        ],
        
      }
    ]
  }


]);
