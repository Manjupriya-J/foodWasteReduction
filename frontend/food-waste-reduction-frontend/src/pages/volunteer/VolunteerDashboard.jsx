import React, { useState, useEffect } from "react";
import api from "../../services/api";
import DonationCard from "../../components/Donations/DonationCard";

export default function VolunteerDashboard() {
  const [assigned, setAssigned] = useState([]);

  async function fetchAssigned() {
    try {
      const res = await api.get("/donations/assigned"); // volunteer’s deliveries
      setAssigned(res.data);
    } catch (err) {
      console.error("Failed to load assigned donations:", err);
    }
  }

  useEffect(() => {
    fetchAssigned();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Assigned Donations</h2>
      <div className="space-y-4">
        {assigned.length === 0 ? (
          <p className="text-gray-600">No assigned deliveries yet.</p>
        ) : (
          assigned.map((d) => (
            <DonationCard key={d._id} donation={d} role="volunteer" />
          ))
        )}
      </div>
    </div>
  );
}
