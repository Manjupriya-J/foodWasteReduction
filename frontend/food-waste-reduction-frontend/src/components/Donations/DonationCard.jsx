import React, { useState } from "react";
import api from "../../services/api";
import StatusBadge from "./StatusBadge";

export default function DonationCard({ donation = {}, role }) {
  const [loading, setLoading] = useState(false);

  async function updateStatus(newStatus) {
    try {
      setLoading(true);
      await api.patch(`/donations/${donation._id}/status`, { status: newStatus });
      window.location.reload(); // TODO: later replace with state update for smoother UX
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  }

  // ✅ Base URL for image & invoice
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const base = apiUrl.replace("/api", "");

  return (
    <div className="border p-4 rounded shadow bg-white mb-4 flex justify-between gap-3">
      {/* Left: Donation details */}
      <div className="flex gap-3">
        {donation.imageUrl ? (
          <img
            src={`${base}${donation.imageUrl}`}
            alt="Donation"
            className="w-28 h-28 object-cover rounded"
          />
        ) : (
          <div className="w-28 h-28 bg-gray-100 rounded flex items-center justify-center">
            No Image
          </div>
        )}

        <div>
          <h3 className="text-lg font-semibold">{donation.title || donation.foodItem || "Untitled"}</h3>
          <p className="text-sm text-gray-600">{donation.description || "No description"}</p>
          <p className="text-sm mt-2">
            Servings: {donation.servings ?? "N/A"} • Priority: {donation.priorityScore ?? "N/A"}
          </p>
          <StatusBadge status={donation.status || "N/A"} />
        </div>
      </div>

      {/* Right: Role-specific actions */}
      <div className="flex items-center space-x-2">
        {role === "donor" && donation.status === "delivered" && (
          <a
            href={`${apiUrl}/donations/${donation._id}/invoice`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Download Invoice
          </a>
        )}

        {role === "ngo" && donation.status === "available" && (
          <button
            onClick={() => updateStatus("reserved")}
            disabled={loading}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            {loading ? "Reserving..." : "Reserve"}
          </button>
        )}

        {role === "volunteer" && donation.status === "reserved" && (
          <button
            onClick={() => updateStatus("picked")}
            disabled={loading}
            className="bg-orange-500 text-white px-3 py-1 rounded"
          >
            {loading ? "Updating..." : "Picked Up"}
          </button>
        )}

        {role === "volunteer" && donation.status === "picked" && (
          <button
            onClick={() => updateStatus("delivered")}
            disabled={loading}
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            {loading ? "Updating..." : "Delivered"}
          </button>
        )}

        {role === "ngo" && donation.status === "delivered" && (
          <button
            onClick={() => updateStatus("acknowledged")}
            disabled={loading}
            className="bg-purple-600 text-white px-3 py-1 rounded"
          >
            {loading ? "Updating..." : "Acknowledge"}
          </button>
        )}
      </div>
    </div>
  );
}
