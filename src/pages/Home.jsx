// import { useRef, useState } from 'react';
// import { Canvas } from '@react-three/fiber';
// import { Environment, MeshTransmissionMaterial, Float } from '@react-three/drei';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { useGSAP } from '@gsap/react';

// gsap.registerPlugin(ScrollTrigger);

// // The 3D Scene that reacts to scroll
// const Scroll3DScene = ({ activeStep }) => {
//   const groupRef = useRef();

//   useGSAP(() => {
//     if (!groupRef.current) return;
    
//     // Animate the 3D objects based on which text step is active
//     gsap.to(groupRef.current.rotation, {
//       y: activeStep * (Math.PI / 2),
//       x: activeStep * 0.2,
//       duration: 1.5,
//       ease: "power3.out"
//     });
    
//     // Spread the glass panels apart on step 2 (index 1)
//     const panels = groupRef.current.children.filter(c => c.name === "panel");
//     panels.forEach((panel, i) => {
//       gsap.to(panel.position, {
//         z: activeStep >= 1 ? (i - 1) * 1.5 : 0,
//         duration: 1.5,
//         ease: "power3.out"
//       });
//     });
//   }, [activeStep]);

//   return (
//     <group ref={groupRef}>
//       <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
//         {/* Glass Panels */}
//         <mesh name="panel" position={[0, 0, 0]}>
//           <boxGeometry args={[3, 3, 0.1]} />
//           <MeshTransmissionMaterial thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.04} backside />
//         </mesh>
//         <mesh name="panel" position={[0, 0, 0]}>
//           <boxGeometry args={[3, 3, 0.1]} />
//           <MeshTransmissionMaterial thickness={0.5} roughness={0.1} transmission={1} ior={1.5} chromaticAberration={0.04} backside />
//         </mesh>
        
//         {/* Core Sphere */}
//         <mesh position={[0, 0, 0]}>
//           <sphereGeometry args={[0.8, 64, 64]} />
//           <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.8} />
//         </mesh>
//       </Float>
//     </group>
//   );
// };

// export default function Home() {
//   const containerRef = useRef();
//   const leftColRef = useRef();
//   const [activeStep, setActiveStep] = useState(0);

//   const steps = [
//     { title: "Seamless launch digital presence at scale", desc: "Launch millions of your own branded platforms using our open framework." },
//     { title: "Get instant design & immediate rendering", desc: "Use our library of Token Bonding Curves to instantly generate assets." },
//     { title: "Go further on a multi-dimensional protocol", desc: "Our middleware solutions provide developers interoperability to grow." },
//     { title: "Earn global rewards for your growing brand", desc: "Get rewarded! Use them to fund the continual growth of your app." }
//   ];

//   useGSAP(() => {
//     // Pin the entire section
//     ScrollTrigger.create({
//       trigger: containerRef.current,
//       start: "top top",
//       end: "+=3000", // Length of the scroll
//       pin: true,
//       scrub: true,
//     });

//     // Animate the left text column scrolling up
//     gsap.to(leftColRef.current, {
//       y: () => -(leftColRef.current.scrollHeight - window.innerHeight),
//       ease: "none",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "+=3000",
//         scrub: true,
//         onUpdate: (self) => {
//           // Calculate which step is active based on scroll progress
//           const progress = self.progress;
//           const stepIndex = Math.min(Math.floor(progress * steps.length), steps.length - 1);
//           setActiveStep(stepIndex);
//         }
//       }
//     });
//   }, { scope: containerRef });

//   return (
//     <>
//       {/* Cinematic Hero */}
//       <section className="h-screen flex items-center justify-center text-center px-4 relative overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#111] via-[#050505] to-[#050505] z-0" />
//         <div className="z-10 max-w-5xl">
//           <p className="text-gray-400 text-sm md:text-lg mb-6 uppercase tracking-widest">GNX Protocol powers digital brands</p>
//           <h1 className="text-6xl md:text-[8vw] font-black leading-[0.9] tracking-tighter">
//             Digital economies <br /> made easy.
//           </h1>
//         </div>
//       </section>

//       {/* RLY-Style Pinned Scroll Section */}
//       <section ref={containerRef} className="h-screen w-full flex bg-[#0a0a0a] overflow-hidden relative border-y border-white/10">
        
//         {/* Left Side: Scrolling Text */}
//         <div className="w-full lg:w-1/2 h-full relative overflow-hidden">
//           <div ref={leftColRef} className="absolute top-0 left-0 w-full pt-[40vh] pb-[40vh] px-8 lg:px-24">
//             {steps.map((step, i) => (
//               <div key={i} className="mb-[40vh] transition-opacity duration-500" style={{ opacity: activeStep === i ? 1 : 0.2 }}>
//                 <div className="flex items-start gap-6 mb-4">
//                   <div className={`mt-2 w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold ${activeStep === i ? 'border-[#ccff00] text-[#ccff00]' : 'border-gray-700 text-gray-500'}`}>
//                     0{i + 1}
//                   </div>
//                   <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-tight max-w-md">
//                     {step.title}
//                   </h2>
//                 </div>
//                 <p className="text-gray-500 max-w-sm ml-16 text-sm md:text-base leading-relaxed">
//                   {step.desc}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Side: Fixed 3D Canvas */}
//         <div className="hidden lg:block w-1/2 h-full absolute right-0 top-0">
//           <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
//             <ambientLight intensity={0.5} />
//             <directionalLight position={[10, 10, 10]} intensity={1.5} />
//             <Environment preset="city" />
//             <Scroll3DScene activeStep={activeStep} />
//           </Canvas>
//         </div>
//       </section>
//     </>
//   );
// }


import { useState } from 'react';
import HeroText from '../components/HeroText';
import FeaturesText from '../components/FeaturesText';
import Scene from '../components/Scene';

export default function Home() {
  // -1 represents the Hero section. 0, 1, 2, 3 represent the scroll steps.
  const [activeStep, setActiveStep] = useState(-1);

  return (
    <main className="bg-black min-h-screen text-white relative flex w-full">
      
      {/* LEFT COLUMN: Scrolling HTML Content */}
      <div className="w-full lg:w-1/2 relative z-10 flex flex-col">
        {/* Your exact Framer Motion Hero Text */}
        <HeroText />
        
        {/* The scrolling steps that will update the activeStep state */}
        <FeaturesText setActiveStep={setActiveStep} />
      </div>

      {/* RIGHT COLUMN: Sticky 3D Canvas */}
      {/* This stays locked to the screen while the left side scrolls */}
      <div className="hidden lg:block w-1/2 h-screen sticky top-0 right-0 z-0">
        <Scene activeStep={activeStep} />
      </div>

    </main>
  );
}