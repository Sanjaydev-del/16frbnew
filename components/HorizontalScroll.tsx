import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const rooms = [
  { id: 1, name: "The Grand Suite", price: "$800", img: "https://picsum.photos/seed/room1/1600/900" },
  { id: 2, name: "Ocean Villa", price: "$1200", img: "https://picsum.photos/seed/room2/1600/900" },
  { id: 3, name: "Garden Loft", price: "$600", img: "https://picsum.photos/seed/room3/1600/900" },
  { id: 4, name: "Royal Penthouse", price: "$2500", img: "https://picsum.photos/seed/room4/1600/900" },
  { id: 5, name: "Sky Bungalow", price: "$1500", img: "https://picsum.photos/seed/room5/1600/900" },
];

const HorizontalScroll: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = panelsRef.current;
      const totalWidth = 100 * (panels.length - 1); // 400vw movement for 5 panels

      // Horizontal scroll animation
      gsap.to(containerRef.current, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          // Calculate end based on width to control speed
          end: () => "+=" + (containerRef.current?.scrollWidth || window.innerWidth * 5),
        }
      });

      // Parallax effect for images inside panels
      panels.forEach((panel, i) => {
        if (!panel) return;
        const img = panel.querySelector('img');
        if (img) {
            gsap.fromTo(img, 
                { xPercent: -15, scale: 1.1 },
                { 
                    xPercent: 15,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: gsap.getById("horizontal-scroll"), // Link to horiz scroll
                        start: "left right",
                        end: "right left",
                        scrub: true,
                    }
                }
            );
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen overflow-hidden bg-dark">
      <div 
        ref={containerRef} 
        className="flex h-full w-[500vw] flex-nowrap"
      >
        {rooms.map((room, index) => (
          <div 
            key={room.id} 
            ref={el => panelsRef.current[index] = el}
            className="w-screen h-full relative flex items-center justify-center flex-shrink-0 overflow-hidden"
          >
            <div className="absolute inset-0 z-0">
               <img 
                 src={room.img} 
                 alt={room.name} 
                 className="w-[120%] h-full object-cover opacity-60" 
               />
            </div>
            
            <div className="relative z-10 text-center text-light p-10 bg-black/40 backdrop-blur-md border border-white/10 rounded-lg transform transition-transform hover:scale-105 duration-500 max-w-2xl">
                <span className="block text-accent text-xl tracking-[0.3em] uppercase mb-4">Collection {index + 1}</span>
                <h3 className="text-6xl md:text-8xl mb-6 font-thin">{room.name}</h3>
                <p className="text-2xl font-light mb-8 italic text-white/80">Starting at {room.price} / night</p>
                <button className="px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-dark transition-all uppercase tracking-widest text-sm">
                    View Details
                </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalScroll;