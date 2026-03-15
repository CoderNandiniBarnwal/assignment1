import React from "react";
import { Navigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useUserContext();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    return (
      <div className="text-center mt-20 text-red-600 font-bold text-2xl">
        Access Denied
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
