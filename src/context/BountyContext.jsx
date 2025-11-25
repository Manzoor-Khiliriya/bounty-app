import React, { createContext, useContext, useState, useEffect } from 'react';

const BountyContext = createContext();

const initialData = {
  title: '',
  description: '',
  type: '',
  dominant_core: '',
  mode: 'digital',
  location: '',
  reward: { currency: 'INR', amount: '', winners: '' },
  timeline: { expiration_date: '', estimated_completion: { days: '', hours: '', minutes: '' } },
  hasImpactCertificate: false,
  impactBriefMessage: '',
  has_backer: false,
  backer: { name: '', logo: '', message: '' },
  terms_accepted: false,
};

export const BountyProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('bountyData');
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem('bountyData', JSON.stringify(data));
  }, [data]);

  const update = (newData) => setData(prev => ({ ...prev, ...newData }));

  const reset = () => {
    localStorage.removeItem('bountyData');
    setData(initialData);
  };

  return <BountyContext.Provider value={{ data, update, reset }}>{children}</BountyContext.Provider>;
};

export const useBounty = () => {
  const context = useContext(BountyContext);
  if (!context) throw new Error('useBounty must be used within BountyProvider');
  return context;
};
