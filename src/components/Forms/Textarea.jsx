import React from "react";

export default function Textarea({ label, error, ...props }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">{label}</label>
      <textarea
        {...props}
        className={`w-full border p-2 mb-0 rounded ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
}
