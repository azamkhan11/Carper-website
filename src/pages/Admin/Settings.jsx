import React from "react";

export default function Settings() {
  return (
    <div className="bg-white p-4 rounded shadow-sm max-w-2xl">
      <h3 className="font-semibold mb-4">Store Settings</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-600">Store name</label>
          <input
            className="mt-1 block w-full rounded border p-2"
            defaultValue="My E‑shop"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600">Currency</label>
          <select className="mt-1 block w-full rounded border p-2">
            <option>INR (₹)</option>
            <option>USD ($)</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">
          Save settings
        </button>
      </div>
    </div>
  );
}
