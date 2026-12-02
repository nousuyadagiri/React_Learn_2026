import React from "react";
import { useAuth } from "../context/AuthProvider";

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  const fullName =
    `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.username;
  const initials =
    `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() ||
    "U";

  const profileFields = [
    { label: "User ID", value: `#${user.id}` },
    { label: "Username", value: `@${user.username}` },
    { label: "First Name", value: user.firstName },
    { label: "Last Name", value: user.lastName },
    { label: "Email", value: user.email },
    {
      label: "Gender",
      value: user.gender
        ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1)
        : null,
    },
    { label: "Phone", value: user.phone },
    { label: "Birth Date", value: user.birthDate },
    { label: "Role", value: user.role },
    {
      label: "Company",
      value: user.company?.name
        ? `${user.company.name}${user.company.title ? ` (${user.company.title})` : ""}`
        : null,
    },
    {
      label: "Location",
      value: user.address?.city
        ? `${user.address.city}${user.address.state ? `, ${user.address.state}` : ""}`
        : null,
    },
  ].filter((field) => Boolean(field.value));

  return (
    <div className="space-y-8">
      {/* Hero Profile Card */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-transparent border border-white/10 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt={fullName}
                className="h-16 w-16 rounded-2xl object-cover ring-2 ring-indigo-500/40 bg-zinc-900 shadow-lg"
              />
            ) : (
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xl font-semibold text-white shadow-lg">
                {initials}
              </div>
            )}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {fullName}
              </h1>
              <p className="text-sm text-zinc-400 mt-0.5">{user.email}</p>
            </div>
          </div>

          <span className="self-start sm:self-center text-xs font-medium text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-3.5 py-1.5 rounded-full">
            @{user.username}
          </span>
        </div>
      </section>

      {/* Account Details */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-4">
          Account Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profileFields.map((field) => (
            <div
              key={field.label}
              className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-indigo-500/30 rounded-xl p-4 transition-all"
            >
              <p className="text-xs text-zinc-400">{field.label}</p>
              <p className="text-sm font-semibold text-white mt-1 truncate">
                {field.value}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
