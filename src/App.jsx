import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Step1Basic from './pages/Step1Basic';
import Step2Rewards from './pages/Step2Rewards';
import Step3Backer from './pages/Step3Backer';
import Confirmation from './pages/Confirmation';
import Result from './pages/Result';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/step1" />} />
      <Route path="/step1" element={<Step1Basic />} />
      <Route path="/step2" element={<Step2Rewards />} />
      <Route path="/step3" element={<Step3Backer />} />
      <Route path="/confirmation" element={<Confirmation />} />
      <Route path="/result" element={<Result />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
