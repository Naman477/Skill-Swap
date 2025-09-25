import React from 'react';
import ReactDOM from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import App from './App';
import './index.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Set default GSAP settings
gsap.defaults({
  ease: "power2.out",
  duration: 0.5
});

// Global GSAP configurations
ScrollTrigger.config({ 
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
});

// Create root and render app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);