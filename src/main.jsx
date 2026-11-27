import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initPWA } from './utils/pwa';
import './styles/global.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/motion.css';
import './styles/features.css';

initPWA();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
