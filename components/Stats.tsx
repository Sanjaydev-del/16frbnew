import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stats = [
  { id: 1, value: 2005, label: "Established", suffix: "" },
  { id: 2, value: 48, label: "Luxury Rooms", suffix: "" },
  { id: 3, value: 10000, label: "Happy Guests", suffix: "+" },
  { id: 4, value: 98, label: "Satisfaction", suffix: "%" },
];

const Stats: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      stats.forEach((stat, i) => {
        const obj = { val: 0 };
        const element = document.getElementById(`stat-${stat.id}`);
        
        if (element) {
            gsap.to(obj, {
                val: stat.value,
                duration: 2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                },
                onUpdate: () => {
                    element.innerHTML = Math.floor(obj.val).toLocaleString() + stat.suffix;
                }
            });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-primary text-light">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col items-center">
                    <div 
                        id={`stat-${stat.id}`} 
                        className="text-6xl md:text-8xl font-serif text-accent mb-4"
                    >
                        0
                    </div>
                    <div className="text-xl tracking-widest uppercase opacity-80 border-t border-accent/30 pt-4 w-full">
                        {stat.label}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;