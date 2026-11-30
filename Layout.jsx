import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./src/components/common/Header";
import Footer from "./src/components/common/Footer";

function Layout() {
  return (
    <>
      <Navbar />

      <main className="min-h-dvh flex justify-center items-center">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default Layout;
