import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const TextReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const text = textRef.current;
      
      // Initial state
      gsap.set(text, { 
        clipPath: "inset(100% 0 0 0)",
        y: 100
      });

      gsap.to(text, {
        clipPath: "inset(0% 0 0 0)",
        y: 0,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 1,
        }
      });
      
      // Gradient background animation on the text
      gsap.to(text, {
        backgroundPosition: "0% 100%",
        ease: "none",
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="min-h-[80vh] flex items-center justify-center bg-dark overflow-hidden py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 
            ref={textRef} 
            className="text-[12vw] leading-[0.9] font-serif text-transparent bg-clip-text bg-gradient-to-b from-accent via-light to-accent bg-[length:100%_200%]"
        >
          UNFORGETTABLE
          <br />
          EXPERIENCES
        </h2>
      </div>
    </section>
  );
};

export default TextReveal;