import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const stepsData = [
  { 
    title: "Strategic Growth", 
    desc: "We engineer focused, data-driven scaling solutions to accelerate your business vision. By identifying key leverage points in your market, we ensure sustainable and exponential growth.",
    points: [
      "Market Penetration & Competitor Analysis",
      "Conversion Rate Optimization (CRO)",
      "Scalable Infrastructure Planning"
    ]
  },
  { 
    title: "Network Expansion", 
    desc: "Build robust key partnerships and integrate across every digital medium seamlessly. Our network expansion protocols ensure your brand is omnipresent and interconnected.",
    points: [
      "B2B Synergy & Partnership Mapping",
      "Cross-Platform API Integrations",
      "Global Vendor Networking"
    ]
  },
  { 
    title: "Global Reach", 
    desc: "Connect continents and earn global attention for your growing brand. We break down geographical barriers, allowing your business to thrive in international markets.",
    points: [
      "Multi-lingual Brand Localization",
      "International Compliance Standards"
    ]
  }
];

export default function FeaturesText({ setActiveStep }) {
  const containerRef = useRef();
  const textRefs = useRef([]);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      onLeaveBack: () => setActiveStep(-1),
    });

    textRefs.current.forEach((el, index) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveStep(index),
        onEnterBack: () => setActiveStep(index),
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full pb-32">
      
      {/* HEADER SECTION - Gap fixed by adjusting margins/padding */}
      <div className="px-8 lg:px-24 pt-24 mb-5">
        <p className="text-[#EBDDA4] text-sm font-bold tracking-[0.2em] uppercase mb-4">
          The Expansion Protocol
        </p>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-gray-400">
          Architecting your <br className="hidden md:block" />
          <span className="font-medium text-white">Global Dominance.</span>
        </h2>
      </div>

      {stepsData.map((step, i) => (
        <div 
          key={i} 
          ref={(el) => (textRefs.current[i] = el)}
          // Changed from min-h-[85vh] to py-20 to pull the text up
          className="py-6 lg:py-8 flex flex-col justify-center px-8 lg:px-24" 
        >
          <div className="flex items-start gap-6 mb-6">
            <div className="mt-2 w-12 h-12 rounded-full border border-gray-800 text-[#EBDDA4] bg-zinc-950/50 flex items-center justify-center text-sm font-bold shrink-0 shadow-[0_0_15px_rgba(235,221,164,0.05)]">
              0{i + 1}
            </div>
            <div className="flex flex-col">
              <h3 className="text-4xl md:text-6xl font-light tracking-tight leading-tight max-w-xl mb-6">
                {step.title}
              </h3>
              <p className="text-xl text-gray-400 max-w-lg font-light leading-relaxed mb-8">
                {step.desc}
              </p>
              
              <ul className="space-y-4">
                {step.points.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EBDDA4] shadow-[0_0_8px_rgba(235,221,164,0.6)]" />
                    <span className="text-lg font-light tracking-wide">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}