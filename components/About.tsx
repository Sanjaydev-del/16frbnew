import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Split reveal animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "center center",
          scrub: 1,
        }
      });

      tl.fromTo(leftRef.current, 
        { xPercent: -100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1 }
      )
      .fromTo(rightRef.current,
        { xPercent: 100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1 },
        "<" // Sync start
      );

      // Pin and read
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: rightRef.current,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
        color: "#d4af37", // Highlight color change
        stagger: 0.1
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col md:flex-row overflow-hidden bg-light">
      <div ref={leftRef} className="w-full md:w-1/2 h-[50vh] md:h-screen relative">
        <img 
          src="https://picsum.photos/seed/kaskady_lobby/800/1200" 
          alt="Lobby" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
      </div>
      
      <div ref={rightRef} className="w-full md:w-1/2 h-screen flex items-center justify-center bg-white p-8 md:p-20">
        <div ref={textRef} className="max-w-xl">
          <h2 className="text-5xl md:text-7xl mb-8 text-primary">The Narrative</h2>
          <p className="text-xl md:text-2xl leading-relaxed text-dark/80 font-light">
            Nestled between the mountains and the sky, Kaskady is more than a hotel. 
            It is a sanctuary of silence, a gallery of moments, and a timeline of 
            unforgettable memories waiting to be written. Experience luxury redefined 
            through the lens of nature.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;