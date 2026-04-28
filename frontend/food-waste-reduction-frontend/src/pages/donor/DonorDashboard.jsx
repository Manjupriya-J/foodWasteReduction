import React, { useState, useEffect } from "react";
import api from "../../services/api";
import DonationForm from "../../components/Donations/DonationForm";
import DonationCard from "../../components/Donations/DonationCard";

export default function DonorDashboard() {
  const [donations, setDonations] = useState([]);

  async function fetchDonations() {
    try {
      const res = await api.get("/donations/mine"); // donor’s own donations
      setDonations(res.data);
    } catch (err) {
      console.error("Failed to load donations:", err);
    }
  }

  useEffect(() => {
    fetchDonations();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Your Donations</h2>

      {/* Create Donation */}
      <DonationForm onCreated={fetchDonations} />

      {/* List */}
      <div className="space-y-4">
        {donations.length === 0 ? (
          <p className="text-gray-600">No donations yet. Create one above.</p>
        ) : (
          donations.map((d) => (
            <DonationCard key={d._id} donation={d} role="donor" />
          ))
        )}
      </div>
    </div>
  );
}
