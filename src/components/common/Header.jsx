import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const Header = () => {
  const { logout } = useAuth();
  return (
    <div className="bg-slate-700 py-3 px-10 w-full text-white flex justify-between">
      <Link to="/" className="tetx-2xl font-bold">
        Nousu
      </Link>
      <div className="inline-flex items-center gap-4">
        <Link to="/about">About us</Link>
        <Link to="contact">Contact</Link>
        <Link
          onClick={logout}
          className="bg-red-400 hover:bg-red-500 transition-colors duration-200 px-3 py-2 rounded-md"
        >
          Logout
        </Link>
      </div>
    </div>
  );
};

export default Header;
