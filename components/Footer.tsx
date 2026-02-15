import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Footer: React.FC = () => {
  const btnRef = useRef<HTMLButtonElement>(null);
  
  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    // Magnetic effect
    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <footer className="h-screen bg-dark text-light flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-dark to-dark opacity-50"></div>
      
      <div className="relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-serif mb-12 opacity-80">Ready to Escape?</h2>
        
        <button 
            ref={btnRef}
            className="group relative inline-flex items-center justify-center w-48 h-48 md:w-64 md:h-64 rounded-full border border-white/20 hover:border-accent bg-transparent hover:bg-accent/10 transition-colors duration-300"
        >
            <span className="text-xl md:text-2xl tracking-widest uppercase group-hover:scale-110 transition-transform duration-300">
                Book Now
            </span>
            <div className="absolute inset-0 rounded-full border border-white/5 scale-110 animate-pulse"></div>
        </button>
      </div>

      <div className="absolute bottom-10 left-0 w-full flex justify-between px-10 text-xs uppercase tracking-widest opacity-40">
        <span>© 2024 Kaskady Hotel</span>
        <div className="flex gap-4">
            <a href="#" className="hover:text-accent">Instagram</a>
            <a href="#" className="hover:text-accent">Twitter</a>
            <a href="#" className="hover:text-accent">Facebook</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;