import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const payload = state?.payload;

  useEffect(() => {
    if (!payload) navigate('/');
    const timer = setTimeout(() => navigate('/result', { state: { payload } }), 1500);
    return () => clearTimeout(timer);
  }, [payload, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center p-6 bg-gray-100 rounded shadow">
        <h2 className="text-2xl font-bold mb-2">Bounty Created!</h2>
        <p>Redirecting to result page...</p>
      </div>
    </div>
  );
}
