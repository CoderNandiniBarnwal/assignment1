import React from "react";

function UserContentCard() {
  return (
    <div className="bg-blue-100 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2">User Content</h2>
      <p>This content is only visible to users with USER role.</p>
    </div>
  );
}

export default UserContentCard;
