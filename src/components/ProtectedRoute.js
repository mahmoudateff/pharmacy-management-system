import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const user = localStorage.getItem("pharmacy_user");

  // لو مفيش login
  if (!user) {
    return <Navigate to="/" />;
  }

  // لو role غلط
  if (role && user !== role) {
    return <Navigate to="/" />;
  }

  return children;
}