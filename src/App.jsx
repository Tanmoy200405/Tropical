import React, { useEffect, useState } from 'react';
import imagesLoaded from 'imagesloaded';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Conservation from './components/Conservation';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const imgLoad = imagesLoaded(document.querySelectorAll('img'), { background: true });
    
    const handleLoadComplete = () => {
      setIsLoading(false);
      setTimeout(() => ScrollTrigger.refresh(), 100);
    };

    imgLoad.on('always', handleLoadComplete);

    // Safety timeout: force open after 5 seconds if images are slow
    const safetyTimeout = setTimeout(handleLoadComplete, 5000);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <div className={`bg-jungle-dark min-h-screen ${isLoading ? 'cursor-wait' : ''}`}>
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[3000] bg-jungle-deep flex justify-center items-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-px bg-jungle-accent animate-pulse" />
            <span className="text-jungle-accent uppercase tracking-[0.5em] text-xs animate-pulse">Initializing Ecosystem</span>
          </div>
        </div>
      )}

      <div className={`relative ${isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}`}>
        <Navbar />
        <Hero />
        <About />
        <Gallery />
        <Conservation />
        <Footer />
        
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-jungle-accent/10 backdrop-blur-xl border border-white/10 text-white flex justify-center items-center z-[100] transition-all duration-500 hover:bg-jungle-accent hover:text-jungle-deep group"
        >
          <svg className="w-6 h-6 fill-current group-hover:-translate-y-1 transition-transform" viewBox="0 0 24 24">
            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default App;
