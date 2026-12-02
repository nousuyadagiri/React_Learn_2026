import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const Footer = () => {
  const { user } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#09090f]/80 text-zinc-500">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-zinc-200">Nousu</span>
          {user && (
            <>
              <span>&middot;</span>
              <span className="text-indigo-400">@{user.username}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-5">
          <Link to="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
        </div>

        <p>&copy; {year} Nousu</p>
      </div>
    </footer>
  );
};

export default Footer;
