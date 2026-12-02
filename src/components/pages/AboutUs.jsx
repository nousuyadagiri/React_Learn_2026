import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const AboutUs = () => {
  const { user } = useAuth();

  if (!user) return null;

  const fullName =
    `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.username;

  return (
    <div className="space-y-8 max-w-3xl">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-transparent border border-white/10 p-6 sm:p-8 backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
          Account Profile
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          About {fullName}
        </h1>
        <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
          Signed in as <span className="text-indigo-300 font-medium">@{user.username}</span>{" "}
          (ID #{user.id}) with email{" "}
          <span className="text-white font-medium">{user.email}</span>.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-xl p-4 transition-all">
          <p className="text-xs text-zinc-400">Full Name</p>
          <p className="text-sm font-semibold text-white mt-1">{fullName}</p>
        </div>
        <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-xl p-4 transition-all">
          <p className="text-xs text-zinc-400">Username</p>
          <p className="text-sm font-semibold text-white mt-1">
            @{user.username}
          </p>
        </div>
        <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-xl p-4 transition-all">
          <p className="text-xs text-zinc-400">Email</p>
          <p className="text-sm font-semibold text-white mt-1 truncate">
            {user.email}
          </p>
        </div>
        {user.gender && (
          <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-xl p-4 transition-all">
            <p className="text-xs text-zinc-400">Gender</p>
            <p className="text-sm font-semibold text-white mt-1">
              {user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
            </p>
          </div>
        )}
      </section>

      <div>
        <Link
          to="/dashboard"
          className="inline-flex items-center text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default AboutUs;
