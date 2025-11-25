import React from "react";

export default function RadioGroup({ label, options, value, onChange }) {
  return (
    <div className="mb-4">
      <span className="block font-semibold mb-1">{label}</span>
      <div className="flex gap-4">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-1">
            <input
              type="radio"
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}
