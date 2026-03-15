// src/components/Dashboard.jsx
import React from "react";
import { useUserContext } from "../context/UserContext";
import UserContentCard from "./UserContentCard";
import AdminContentCard from "./AdminContentCard";

function Dashboard() {
  const { user } = useUserContext();

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {user.role === "USER" && <UserContentCard />}
        {user.role === "ADMIN" && <AdminContentCard />}
      </div>
    </div>
  );
}

export default Dashboard;
