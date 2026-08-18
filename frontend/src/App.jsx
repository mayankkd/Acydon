import React, { useRef, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import FeatureSection from './components/FeatureSection';
import Workflow from './components/Workflow';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const dashboardRef = useRef(null);
  const [theme, setTheme] = useState('light'); // 'light' (normal) | 'dark'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenDemo = () => {
    if (dashboardRef.current) {
      dashboardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const el = document.getElementById('demo') || document.getElementById('product');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="app-container" data-theme={theme}>
      {/* Navigation */}
      <Navbar onOpenDemo={handleOpenDemo} theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Landing Flow */}
      <main id="main-content">
        {/* Hero */}
        <Hero onOpenDemo={handleOpenDemo} />

        {/* Live Product Dashboard Preview (Interactive Component) */}
        <Dashboard dashboardRef={dashboardRef} />

        {/* Section 1: Why Pulse */}
        <FeatureSection />

        {/* Section 2: How It Works */}
        <Workflow />

        {/* Section 3: Final CTA */}
        <CTA onOpenDemo={handleOpenDemo} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
