import React, { useState, useEffect } from "react";
import api from "../../services/api";
import DonationCard from "../../components/Donations/DonationCard";

export default function NGODashboard() {
  const [donations, setDonations] = useState([]);

  async function fetchNearby(lat, lng) {
    try {
      const res = await api.get(`/donations/nearby?lat=${lat}&lng=${lng}&radiusKm=10`);
      setDonations(res.data);
    } catch (err) {
      console.error("Failed to load nearby donations:", err);
    }
  }

  useEffect(() => {
    // try geolocation, fallback to hardcoded
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchNearby(pos.coords.latitude, pos.coords.longitude),
      () => fetchNearby(12.97, 77.59) // fallback: Bangalore coords
    );
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Nearby Donations</h2>
      <div className="space-y-4">
        {donations.length === 0 ? (
          <p className="text-gray-600">No nearby donations right now.</p>
        ) : (
          donations.map((d) => (
            <DonationCard key={d._id} donation={d} role="ngo" />
          ))
        )}
      </div>
    </div>
  );
}
