// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";
import DonationCard from "../components/Donations/DonationCard";

export default function Dashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDonations() {
      try {
        const res = await api.get("/donations");
        // ✅ Make sure it's always an array
        setDonations(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Failed to load donations", err);
        setDonations([]);
      } finally {
        setLoading(false);
      }
    }

    fetchDonations();
  }, []);

  if (loading) return <p className="p-4">Loading donations...</p>;

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold mb-4">Available Donations</h2>

      {donations.length > 0 ? (
        donations.map((donation) => (
          <DonationCard key={donation._id} donation={donation} />
        ))
      ) : (
        <p className="text-gray-600">No donations found.</p>
      )}
    </div>
  );
}
