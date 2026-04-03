import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-background min-h-screen text-inverse-surface">
      <Hero />
      <Features />
      <Pricing />
      <Contact />
    </div>
  );
}

export default App;
