import React from "react";

export default function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
    >
      {children}
    </button>
  );
}
