import React from "react";
import { replace, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col gap-3 justify-center items-center">
      <h3>Page was not found</h3>
      <button
        onClick={() => navigate("/", { replace: true })}
        className="px-3 py-2 rounded-md bg-green-600"
      >
        Back to Home
      </button>
    </div>
  );
};

export default NotFound;
