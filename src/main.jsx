import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { BountyProvider } from './context/BountyContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BountyProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </BountyProvider>
  </React.StrictMode>
);
