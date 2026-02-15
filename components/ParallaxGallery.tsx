import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ParallaxGallery: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        // Create parallax effect for each layer with different speeds
        layerRefs.current.forEach((layer, i) => {
            if (!layer) return;
            const speed = (i + 1) * 20; // varying speeds
            
            gsap.to(layer, {
                y: -speed * 5,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[150vh] overflow-hidden bg-light flex items-center justify-center">
      
      {/* Background Text Layer (Slowest) */}
      <div ref={el => layerRefs.current[0] = el} className="absolute inset-0 flex items-center justify-center z-0 opacity-10 pointer-events-none">
         <h2 className="text-[20vw] font-serif text-primary">RELAX</h2>
      </div>

      {/* Back Layer Images */}
      <div ref={el => layerRefs.current[1] = el} className="absolute top-[20%] left-[10%] w-[30vw] h-[40vh] z-10 shadow-2xl">
        <img src="https://picsum.photos/seed/spa1/600/800" alt="Spa" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
      </div>

      <div ref={el => layerRefs.current[2] = el} className="absolute bottom-[10%] right-[10%] w-[25vw] h-[35vh] z-10 shadow-2xl">
        <img src="https://picsum.photos/seed/spa2/600/800" alt="Detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
      </div>

      {/* Middle Layer (Center focus) */}
      <div ref={el => layerRefs.current[3] = el} className="relative z-20 w-[40vw] h-[60vh] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
         <img src="https://picsum.photos/seed/spa_main/800/1200" alt="Main" className="w-full h-full object-cover" />
         <div className="absolute -bottom-12 -right-12 bg-white p-8 max-w-xs shadow-xl hidden md:block">
            <p className="font-serif italic text-2xl text-primary">"Peace comes from within. Do not seek it without."</p>
         </div>
      </div>

      {/* Front Layer (Fastest) - Floating elements */}
      <div ref={el => layerRefs.current[4] = el} className="absolute top-[15%] right-[20%] w-24 h-24 bg-accent/20 rounded-full blur-xl z-30 mix-blend-multiply"></div>
      <div ref={el => layerRefs.current[5] = el} className="absolute bottom-[20%] left-[20%] w-32 h-32 bg-primary/20 rounded-full blur-xl z-30 mix-blend-multiply"></div>

    </section>
  );
};

export default ParallaxGallery;