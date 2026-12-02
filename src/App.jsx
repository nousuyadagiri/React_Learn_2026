import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Dashboard from "./components/pages/Dashboard";
import Explore from "./components/pages/Explore";
import Tasks from "./components/pages/Tasks";
import SignUp from "./components/auth/SignUp";
import SignIn from "./components/auth/SignIn";
import AboutUs from "./components/pages/AboutUs";
import Contact from "./components/pages/Contact";
import NotFound from "./components/pages/NotFound";
import Layout from "../Layout";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<NotFound />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="explore" element={<Explore />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
