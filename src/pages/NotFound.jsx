import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Forms/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="p-6 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="mb-4">Page Not Found</p>
      <Button
        onClick={() => navigate('/step1')}
        className="px-4 py-2"
      >
        Go to Step 1
      </Button>
    </div>
  );
}
