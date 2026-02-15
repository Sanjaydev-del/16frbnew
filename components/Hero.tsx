import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // Pin for 200vh
          pin: true,
          scrub: 1,
        }
      });

      tl.to(bgRef.current, {
        scale: 1.5,
        opacity: 0.3,
        duration: 1
      }, 0)
      .to(titleRef.current, {
        y: -200,
        opacity: 0,
        duration: 0.8
      }, 0)
      .to(subtitleRef.current, {
        opacity: 0,
        duration: 0.5
      }, 0.2);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-dark text-light">
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
        style={{ backgroundImage: 'url(https://picsum.photos/seed/kaskady_hero/1920/1080)' }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <p ref={subtitleRef} className="text-xl md:text-2xl tracking-[0.2em] mb-4 text-accent uppercase">
          Welcome to Paradise
        </p>
        <h1 ref={titleRef} className="text-6xl md:text-9xl font-light tracking-tighter mix-blend-overlay text-white">
          KASKADY
        </h1>
        <div className="absolute bottom-[-40vh] left-0 right-0 text-center">
            <span className="text-sm uppercase tracking-widest text-white/50 animate-bounce">Scroll to Explore</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;