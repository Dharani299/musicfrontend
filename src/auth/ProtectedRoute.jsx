import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// Simple mock auth check (replace with real auth logic)
const ProtectedRoute = ({ role }) => {
  const isLoggedIn = true; // set false to test redirect
  const userRole = "user"; // or "admin"

  if (!isLoggedIn || (role && userRole !== role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
