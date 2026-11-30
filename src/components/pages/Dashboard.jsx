import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";

const Dashboard = () => {
  const { user } = useAuth(); // This is a custom hook that will be used to access the user context
  const users = user ? [user] : []; // Access the users array from the user object, or use an empty array if user is null
  return (
  <div>
      <h3 className="text-xl font-bold mb-5">
        Dashboard Page
      </h3>

      {users.map((user) => (
        <div
          key={user.id}
          className="border border-slate-100/50 rounded-md p-4 mb-2"
        >
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>First Name:</strong> {user.firstName}</p>
          <p><strong>Last Name:</strong> {user.lastName}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
