import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const features = [
  { title: "Thermal Pools", desc: "Natural healing waters", img: "https://picsum.photos/seed/feat1/400/500" },
  { title: "Sauna World", desc: "Nordic traditions", img: "https://picsum.photos/seed/feat2/400/500" },
  { title: "Fine Dining", desc: "Michelin starred", img: "https://picsum.photos/seed/feat3/400/500" },
  { title: "Spa & Wellness", desc: "Rejuvenate body & soul", img: "https://picsum.photos/seed/feat4/400/500" },
  { title: "Event Spaces", desc: "Memorable gatherings", img: "https://picsum.photos/seed/feat5/400/500" },
  { title: "Concierge", desc: "24/7 Personal service", img: "https://picsum.photos/seed/feat6/400/500" },
];

const Features: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        
        gsap.fromTo(card, 
          { 
            y: 150, 
            opacity: 0, 
            rotateX: 45, 
            scale: 0.8 
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            duration: 1.2,
            ease: "elastic.out(1, 0.75)",
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=10%", // Start when top of card hits bottom 10% of viewport
              end: "top center",
              toggleActions: "play none none reverse",
              // stagger effect is achieved by individual triggers or we could use a parent trigger with stagger
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-light min-h-screen px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
            <h2 className="text-5xl md:text-7xl text-primary mb-4">Amenities</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {features.map((feature, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="group relative h-[500px] overflow-hidden rounded-xl bg-white shadow-xl transform-gpu"
              style={{ perspective: '1000px' }}
            >
              <div className="absolute inset-0 bg-dark z-0">
                <img 
                    src={feature.img} 
                    alt={feature.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent z-10" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl text-light font-serif mb-2">{feature.title}</h3>
                <p className="text-accent text-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;