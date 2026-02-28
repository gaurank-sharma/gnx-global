// import { Link, useLocation } from 'react-router-dom';

// export default function Navbar() {
//   const location = useLocation();
//   const links = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Clientele", path: "/clientele" },
//     { name: "Contact", path: "/contact" }
//   ];

//   return (
//     <nav className="fixed top-0 w-full z-50 mix-blend-difference px-8 md:px-12 py-8 flex justify-between items-center pointer-events-none">
//       <div className="text-xl md:text-2xl font-black tracking-tighter text-white pointer-events-auto">
//         <Link to="/">GNX GLOBAL</Link>
//       </div>
//       <ul className="flex gap-8 text-xs md:text-sm font-medium text-gray-400 pointer-events-auto">
//         {links.map((link) => (
//           <li key={link.name}>
//             <Link 
//               to={link.path} 
//               className={`hover:text-white transition-colors ${location.pathname === link.path ? 'text-[#ccff00]' : ''}`}
//             >
//               {link.name}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }


import React, { useState, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Center } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// ==========================================
// 1. CUSTOM 3D ARROW SHAPE FOR LOGO
// ==========================================
const createArrowShape = () => {
  const shape = new THREE.Shape();
  shape.moveTo(-1.6, -1.2); 
  shape.lineTo(-0.6, -0.2); 
  shape.lineTo(-0.1, -0.7); 
  shape.lineTo(1.1, 0.5);   
  shape.lineTo(1.5, 0.1);   
  shape.lineTo(1.8, 1.4);   
  shape.lineTo(0.5, 1.1);   
  shape.lineTo(0.9, 0.7);   
  shape.lineTo(-0.1, -0.3); 
  shape.lineTo(-0.6, 0.2);  
  shape.lineTo(-1.8, -1.0); 
  shape.lineTo(-1.6, -1.2); 
  return shape;
};

const Animated3DLogo = () => {
  const globeRef = useRef();
  const arrowRef = useRef();

  const arrowShape = useMemo(() => createArrowShape(), []);
  const extrudeSettings = {
    depth: 0.3,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 2,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  };

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(globeRef.current.rotation, {
      y: "+=" + Math.PI * 2, 
      duration: 2.0,
      ease: "power2.inOut"
    })
    .to(arrowRef.current.position, {
      y: 0.3,
      z: 0.8,
      duration: 0.5,
      ease: "power2.out"
    })
    .to(arrowRef.current.scale, {
      x: 1.15, 
      y: 1.15, 
      z: 1.15,
      duration: 0.5,
      ease: "power2.out"
    }, "<") 
    .to(arrowRef.current.position, {
      y: 0,
      z: 0.5,
      duration: 0.6,
      ease: "bounce.out"
    })
    .to(arrowRef.current.scale, {
      x: 1, 
      y: 1, 
      z: 1,
      duration: 0.6,
      ease: "bounce.out"
    }, "<")
    .to({}, { duration: 0.5 });
  }, []);

  return (
    <group scale={1.2}>
      <group ref={globeRef}>
        <Sphere args={[1.3, 32, 32]}>
          <meshStandardMaterial color="#261608" roughness={0.5} metalness={0.5} />
        </Sphere>
        <Sphere args={[1.32, 16, 16]}>
          <meshStandardMaterial color="#ba9658ff" wireframe={true} wireframeLinewidth={2} />
        </Sphere>
      </group>
      <group ref={arrowRef} position={[0, 0, 0.5]}>
        <Center>
          <mesh>
            <extrudeGeometry args={[arrowShape, extrudeSettings]} />
            <meshStandardMaterial 
              color="#f5d34dff" 
              metalness={0.8} 
              roughness={0.2} 
              depthTest={false} 
              renderOrder={1}    
            />
          </mesh>
        </Center>
      </group>
    </group>
  );
};

const GNXLogo3D = () => {
  return (
    <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 cursor-pointer">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <spotLight position={[-5, 5, 2]} intensity={2} color="#F4E3AD" />
        <pointLight position={[0, -2, 5]} intensity={0.8} color="#DDA750" />
        <Animated3DLogo />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
};

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Clientele", path: "/clientele" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    /* Removed 'fixed', 'top-0', and 'mix-blend-difference'. Added 'bg-black' and 'relative' */
    <nav className="relative w-full z-50 bg-black px-8 md:px-12 py-6 flex justify-between items-center border-b border-zinc-900">
      
      {/* LOGO SECTION */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-4">
          <GNXLogo3D />
          {/* Changed hover color to gold */}
          <span className="text-xl md:text-2xl font-black tracking-tighter text-white hover:text-[#EBDDA4] transition-colors">
            GNX GLOBAL
          </span>
        </Link>
      </div>

      {/* DESKTOP LINKS */}
      <ul className="hidden md:flex gap-8 text-xs md:text-sm font-medium text-gray-400">
        {links.map((link) => (
          <li key={link.name}>
            <Link 
              to={link.path} 
              /* Updated hover and active colors to #EBDDA4 gold */
              className={`hover:text-[#EBDDA4] transition-colors ${location.pathname === link.path ? 'text-[#EBDDA4]' : ''}`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* MOBILE HAMBURGER BUTTON */}
      <div className="md:hidden z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-white p-2 flex flex-col justify-center items-center w-10 h-10"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : 'mb-1.5'}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 mb-1.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed top-0 left-0 w-full h-screen bg-[#050505] flex flex-col items-center justify-center z-[60]"
          >
            <ul className="flex flex-col gap-8 text-2xl font-bold text-gray-400 text-center">
              {links.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    onClick={() => setIsOpen(false)}
                    className={`transition-colors ${location.pathname === link.path ? 'text-[#EBDDA4]' : 'text-white hover:text-[#EBDDA4]'}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}