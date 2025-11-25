import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useBounty } from "../context/BountyContext";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { reset } = useBounty();
  const payload = state?.payload;

  if (!payload) return <div className="p-6">No payload found</div>;

  return (
    <div className="p-6 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Bounty Result</h2>
      <pre className="bg-gray-100 p-4 rounded overflow-x-auto">
        {JSON.stringify(payload, null, 2)}
      </pre>
      <button
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => {
          reset();
          navigate("/");
        }}
      >
        Create New Bounty
      </button>
    </div>
  );
}
