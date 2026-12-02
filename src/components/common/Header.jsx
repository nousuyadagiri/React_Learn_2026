import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { LogOut, Menu, X, Sparkles } from "lucide-react";

const Header = () => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
      isActive
        ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 shadow-sm"
        : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
    }`;

  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() || "U"
    : "U";

  return (
    <header className="sticky top-0 z-50 bg-[#09090f]/75 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-semibold tracking-tight text-white">
              Nousu
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/explore" className={navLinkClass}>
              Explore
            </NavLink>
            <NavLink to="/tasks" className={navLinkClass}>
              Tasks
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* User & Logout (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-2.5 pr-3 border-r border-white/10">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-500/30"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-semibold text-white">
                    {initials}
                  </div>
                )}
                <span className="text-sm font-medium text-zinc-200">
                  {user.firstName} {user.lastName}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white border border-white/10 hover:border-rose-500/40 hover:bg-rose-500/10 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#09090f]/95 backdrop-blur-xl px-4 py-3 space-y-1.5">
          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/explore"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
          >
            Explore
          </NavLink>
          <NavLink
            to="/tasks"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
          >
            Tasks
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `block ${navLinkClass({ isActive })}`}
          >
            Contact
          </NavLink>

          <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between">
            {user && (
              <div className="flex items-center gap-2">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="h-7 w-7 rounded-full object-cover ring-1 ring-indigo-500/40"
                  />
                ) : (
                  <div className="h-7 w-7 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-medium text-white">
                    {initials}
                  </div>
                )}
                <span className="text-sm text-zinc-200">
                  {user.firstName} {user.lastName}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-zinc-300 border border-white/10 bg-white/5 px-3 py-1.5 rounded-lg text-xs font-medium"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
