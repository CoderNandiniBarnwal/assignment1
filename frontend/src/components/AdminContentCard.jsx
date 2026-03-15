import React from "react";

function AdminContentCard() {
  return (
    <div className="bg-red-100 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2">Admin Content</h2>
      <p>This content is only visible to users with ADMIN role.</p>
    </div>
  );
}

export default AdminContentCard;
