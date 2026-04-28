import React, { useState } from "react";
import api from "../../services/api";

export default function DonationForm({ onCreated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    servings: "",
    quantityUnit: "servings",
    expiryTime: "",
    closingTime: "",
    lat: "",
    lng: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (image) formData.append("image", image);

      await api.post("/donations", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Donation created successfully!");
      setForm({
        title: "",
        description: "",
        servings: "",
        quantityUnit: "servings",
        expiryTime: "",
        closingTime: "",
        lat: "",
        lng: "",
      });
      setImage(null);

      if (onCreated) onCreated();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating donation");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4 font-semibold">🍲 Create Donation</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          required
          className="w-full p-2 border rounded"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          required
          className="w-full p-2 border rounded"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Servings"
            className="p-2 border rounded"
            value={form.servings}
            onChange={(e) => setForm({ ...form, servings: e.target.value })}
          />
          <select
            className="p-2 border rounded"
            value={form.quantityUnit}
            onChange={(e) =>
              setForm({ ...form, quantityUnit: e.target.value })
            }
          >
            <option value="servings">Servings</option>
            <option value="kg">Kg</option>
            <option value="liters">Liters</option>
          </select>
        </div>

        <input
          type="datetime-local"
          required
          className="w-full p-2 border rounded"
          value={form.expiryTime}
          onChange={(e) => setForm({ ...form, expiryTime: e.target.value })}
        />

        <input
          type="datetime-local"
          required
          className="w-full p-2 border rounded"
          value={form.closingTime}
          onChange={(e) => setForm({ ...form, closingTime: e.target.value })}
        />

        <label className="block">
          Upload Image
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="mt-1"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded"
        >
          {loading ? "Creating..." : "Create Donation"}
        </button>
      </form>
    </div>
  );
}
