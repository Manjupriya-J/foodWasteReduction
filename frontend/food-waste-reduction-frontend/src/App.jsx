import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Dashboard from "./pages/Dashboard";
import CreateDonation from "./components/Donations/CreateDonation";
import DonationList from "./components/Donations/DonationList";
import Navbar from "./components/Layout/Navbar";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import DonorDashboard from "./pages/donor/DonorDashboard";
import NGODashboard from "./pages/ngo/NGODashboard";
import VolunteerDashboard from "./pages/volunteer/VolunteerDashboard";

import { getCurrentUser, getToken } from "./services/authService";
import { connectAfterAuth } from "./services/socket";

export default function App() {
  const user = getCurrentUser();

  // Connect socket after login
  useEffect(() => {
    const token = getToken();
    if (token) connectAfterAuth(token);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Donor-only route */}
          <Route
            path="/donations/create"
            element={
              <ProtectedRoute roles={["donor"]}>
                <CreateDonation />
              </ProtectedRoute>
            }
          />

          {/* Shared donations list (all roles can see) */}
          <Route
            path="/donations"
            element={
              <ProtectedRoute>
                <DonationList />
              </ProtectedRoute>
            }
          />

          {/* Generic dashboard (fallback if needed) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Role-based dashboards */}
          <Route
            path="/dashboard/donor"
            element={
              <ProtectedRoute roles={["donor"]}>
                <DonorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/ngo"
            element={
              <ProtectedRoute roles={["ngo"]}>
                <NGODashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/volunteer"
            element={
              <ProtectedRoute roles={["volunteer"]}>
                <VolunteerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Smart redirect after login */}
          <Route
            path="/home"
            element={
              user ? (
                user.role === "donor" ? (
                  <Navigate to="/dashboard/donor" />
                ) : user.role === "ngo" ? (
                  <Navigate to="/dashboard/ngo" />
                ) : (
                  <Navigate to="/dashboard/volunteer" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
