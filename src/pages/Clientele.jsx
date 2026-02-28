import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Clientele() {
  const containerRef = useRef();

  const projects = [
    { name: "TAKI alpha", size: "w-48 h-48", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80" },
    { name: "shoptoken", size: "w-64 h-64", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80" },
    { name: "RenderForge", size: "w-80 h-80", img: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80" },
    { name: "Apex", size: "w-56 h-56", img: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80" },
  ];

  useEffect(() => {
    // Floating animation for the circles
    const circles = gsap.utils.toArray('.project-circle');
    circles.forEach((circle) => {
      gsap.to(circle, {
        y: "random(-20, 20)",
        x: "random(-20, 20)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen pt-40 px-8 bg-[#050505] flex flex-col items-center overflow-hidden">
      <div className="text-center mb-20 z-10">
        <h1 className="text-4xl md:text-6xl font-light tracking-tight">
          Projects in the <br />
          <span className="text-[#EBDDA4] font-bold">GNX Network</span> using <br />
          GNX Protocol
        </h1>
      </div>

      {/* Floating Circular Grid */}
      <div className="relative w-full max-w-6xl flex justify-center flex-wrap gap-8 md:gap-16">
        {projects.map((proj, i) => (
          <div 
            key={i}
            className={`project-circle relative rounded-full overflow-hidden ${proj.size} border border-white/10 group cursor-pointer bg-neutral-900 flex-shrink-0`}
          >
            <img 
              src={proj.img} 
              alt={proj.name} 
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold tracking-widest text-sm md:text-base opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                {proj.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}