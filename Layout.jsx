import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./src/components/common/Header";
import Footer from "./src/components/common/Footer";

function Layout() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#09090f] text-zinc-100 antialiased relative overflow-x-hidden">
      {/* Subtle ambient top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.16),_transparent_70%)]" />

      <Navbar />

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
