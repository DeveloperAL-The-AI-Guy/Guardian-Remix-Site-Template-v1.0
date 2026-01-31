import React, { useState, useEffect, useRef } from 'react';
import { BackgroundLayers } from './components/Layout/BackgroundLayers';
import { Navigation } from './components/UI/Navigation';
import { Hero } from './components/Sections/Hero';
import { VideoPortal } from './components/Sections/VideoPortal';
import { ProofLoop } from './components/Sections/ProofLoop';
import { MethodMap } from './components/Sections/MethodMap';
import { OfferCTA } from './components/Sections/OfferCTA';
import { Contact } from './components/Sections/Contact';
import { Footer } from './components/Sections/Footer';

// Global Scroll Context could be added here if needed, 
// but we will use local scroll hooks in components for simplicity in this structure.

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate initial asset load for a smoother reveal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen w-full relative selection:bg-guardian-blue selection:text-white transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Layer 0, 1, 2: Video, Grain, Orbits */}
      <BackgroundLayers />

      {/* Layer 3: Navigation */}
      <Navigation />

      {/* Layer 3 & 4: Content & Interactions */}
      <main className="relative z-10 flex flex-col items-center w-full max-w-[1600px] mx-auto px-4 md:px-8">
        <Hero />
        <VideoPortal />
        <ProofLoop />
        <MethodMap />
        <OfferCTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}