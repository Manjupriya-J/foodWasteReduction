import React from "react";

export default function StatusBadge({ status }) {
  const colors = {
    Created: "bg-gray-400",
    Accepted: "bg-blue-400",
    PickedUp: "bg-orange-400",
    Delivered: "bg-purple-400",
    Acknowledged: "bg-green-500",
  };

  return (
    <span className={`inline-block px-2 py-1 text-white text-sm rounded ${colors[status]}`}>
      {status}
    </span>
  );
}
