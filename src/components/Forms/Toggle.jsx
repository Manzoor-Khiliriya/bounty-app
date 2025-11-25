import React from "react";

export default function Toggle({ label, value, onChange }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  );
}
