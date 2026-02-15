import React, { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import HorizontalScroll from './components/HorizontalScroll';
import Features from './components/Features';
import TextReveal from './components/TextReveal';
import ParallaxGallery from './components/ParallaxGallery';
import Stats from './components/Stats';
import Footer from './components/Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register global plugins
gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll setup could go here (e.g., Lenis or Locomotive)
    // For now, we rely on native scroll behavior + GSAP
    
    // Refresh ScrollTrigger on resize to ensure correct calculations
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-light text-dark selection:bg-accent selection:text-white">
      <CustomCursor />
      
      <main>
        <Hero />
        <About />
        <HorizontalScroll />
        <Features />
        <TextReveal />
        <ParallaxGallery />
        <Stats />
        <Footer />
      </main>
      
      {/* Optional Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-accent z-50 origin-left scale-x-0 w-full" id="progress-bar"></div>
    </div>
  );
};

// Add progress bar logic globally
gsap.to("#progress-bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0,
    }
});

export default App;