
// import { Canvas, useFrame } from '@react-three/fiber';
// import { OrbitControls, Sphere, Torus, Cylinder, Box, MeshDistortMaterial } from '@react-three/drei';
// import { useRef } from 'react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';

// const AnimatedShapes = ({ activeStep }) => {
//   const heroRef = useRef();
//   const growthRef = useRef();   // Bar Chart
//   const networkRef = useRef();  // Nodes
//   const globalRef = useRef();   // Globe

//   useFrame((state) => {
//     // Spin the abstract/symmetrical shapes
//     if (heroRef.current) {
//       heroRef.current.rotation.y += 0.002;
//       heroRef.current.rotation.x += 0.001;
//     }
//     if (networkRef.current) {
//       networkRef.current.rotation.y += 0.002;
//       networkRef.current.rotation.z += 0.001;
//     }
//     if (globalRef.current) {
//       globalRef.current.rotation.y += 0.002;
//       globalRef.current.rotation.x += 0.001;
//     }
    
//     // STRATEGIC GROWTH: No 360 spin. Just a smooth hover effect.
//     if (growthRef.current) {
//       growthRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
//     }
//   });

//   useGSAP(() => {
//     const allRefs = [heroRef, growthRef, networkRef, globalRef];

//     let activeIndex = 0; 
//     if (activeStep === -1) activeIndex = 0;
//     if (activeStep === 0) activeIndex = 1; 
//     if (activeStep === 1) activeIndex = 2; 
//     if (activeStep === 2) activeIndex = 3; 

//     allRefs.forEach((ref, idx) => {
//       if (!ref.current) return;
      
//       if (idx === activeIndex) {
//         gsap.to(ref.current.scale, {
//           x: 1, y: 1, z: 1,
//           duration: 1.2,
//           ease: "back.out(1.2)", 
//           overwrite: "auto"
//         });
//       } else {
//         gsap.to(ref.current.scale, {
//           x: 0, y: 0, z: 0,
//           duration: 0.8,
//           ease: "power3.inOut",
//           overwrite: "auto"
//         });
//       }
//     });
//   }, [activeStep]);

//   return (
//     <group>
      
//       {/* -------------------------------------------------- */}
//       {/* HERO SHAPE (-1): Base Distorting Sphere            */}
//       {/* -------------------------------------------------- */}
//       <group ref={heroRef} scale={1}>
//         <Sphere args={[1.6, 64, 64]}>
//           <MeshDistortMaterial color="#EBDDA4" wireframe distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
//         </Sphere>
//       </group>

//       {/* -------------------------------------------------- */}
//       {/* STEP 0: STRATEGIC GROWTH (3D Bar Chart + Trend)    */}
//       {/* -------------------------------------------------- */}
//       <group ref={growthRef} scale={0}>
//         {/* Bar 1 */}
//         <Box args={[0.5, 1.2, 0.5]} position={[-1, -0.6, 0]}>
//           <meshStandardMaterial color="#EBDDA4" wireframe={true} />
//         </Box>
//         {/* Bar 2 */}
//         <Box args={[0.5, 2.0, 0.5]} position={[0, -0.2, 0]}>
//           <meshStandardMaterial color="#EBDDA4" wireframe={true} />
//         </Box>
//         {/* Bar 3 */}
//         <Box args={[0.5, 3.0, 0.5]} position={[1, 0.3, 0]}>
//           <meshStandardMaterial color="#EBDDA4" wireframe={true} />
//         </Box>
//         {/* Floating glowing dot marking the upward trend */}
//         <Sphere args={[0.25, 16, 16]} position={[1, 2.2, 0]}>
//           <MeshDistortMaterial color="#EBDDA4" distort={0.2} speed={3} />
//         </Sphere>
//       </group>

//       {/* -------------------------------------------------- */}
//       {/* STEP 1: NETWORK EXPANSION (8-Point Hub)            */}
//       {/* -------------------------------------------------- */}
//       <group ref={networkRef} scale={0}>
//         <Sphere args={[0.7, 32, 32]}>
//           <MeshDistortMaterial color="#EBDDA4" wireframe distort={0.1} speed={1} />
//         </Sphere>
//         {[...Array(8)].map((_, i) => {
//           const angle = (i / 8) * Math.PI * 2;
//           return (
//             <group key={i} rotation={[0, 0, angle]}>
//               <Cylinder args={[0.02, 0.02, 1.8]} position={[0, 0.9, 0]}>
//                 <meshStandardMaterial color="#EBDDA4" transparent opacity={0.6} />
//               </Cylinder>
//               <Sphere args={[0.15, 16, 16]} position={[0, 1.8, 0]}>
//                 <meshStandardMaterial color="#EBDDA4" />
//               </Sphere>
//             </group>
//           )
//         })}
//       </group>

//       {/* -------------------------------------------------- */}
//       {/* STEP 2: GLOBAL REACH (Globe with Crossed Orbits)   */}
//       {/* -------------------------------------------------- */}
//       <group ref={globalRef} scale={0}>
//         <Sphere args={[1.0, 32, 32]}>
//           <meshStandardMaterial color="#EBDDA4" wireframe />
//         </Sphere>
//         <Torus args={[1.6, 0.06, 16, 100]} rotation={[Math.PI / 4, 0, 0]}>
//           <meshStandardMaterial color="#EBDDA4" />
//         </Torus>
//         <Torus args={[1.6, 0.06, 16, 100]} rotation={[-Math.PI / 4, 0, 0]}>
//           <meshStandardMaterial color="#EBDDA4" />
//         </Torus>
//       </group>

//     </group>
//   );
// };

// export default function Scene({ activeStep }) {
//   return (
//     <Canvas camera={{ position: [0, 0, 6] }}>
//       <ambientLight intensity={0.2} />
//       <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
//       <spotLight position={[-5, 5, -5]} intensity={1} color="#F4E3AD" />
      
//       <AnimatedShapes activeStep={activeStep} />
      
//       <OrbitControls enableZoom={false} enablePan={false} />
//     </Canvas>
//   );
// }


import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Torus, Cylinder, Box, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const AnimatedShapes = ({ activeStep }) => {
  const heroRef = useRef();
  const growthRef = useRef();
  const networkRef = useRef();
  const globalRef = useRef();

  useFrame((state) => {
    if (heroRef.current) heroRef.current.rotation.y += 0.002;
    if (networkRef.current) networkRef.current.rotation.y += 0.002;
    if (globalRef.current) globalRef.current.rotation.y += 0.002;
    
    // Strategic Growth: No 360 spin, just premium hover
    if (growthRef.current && activeStep === 0) {
      growthRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
    }
  });

  useGSAP(() => {
    const allRefs = [heroRef, growthRef, networkRef, globalRef];
    const activeIndex = activeStep + 1;

    allRefs.forEach((ref, idx) => {
      if (!ref.current) return;
      gsap.to(ref.current.scale, {
        x: idx === activeIndex ? 1 : 0,
        y: idx === activeIndex ? 1 : 0,
        z: idx === activeIndex ? 1 : 0,
        duration: 1,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
  }, [activeStep]);

  return (
    <group>
      {/* HERO */}
      <group ref={heroRef} scale={1}>
        <Sphere args={[2.6, 56, 64]}>
          <MeshDistortMaterial color="#EBDDA4" wireframe distort={0.4} speed={2} metalness={0.8} />
        </Sphere>
      </group>

      {/* STRATEGIC GROWTH - STATIC CHART */}
      <group ref={growthRef} scale={0}>
        <Box args={[0.5, 1.2, 0.5]} position={[-1, -0.6, 0]}><meshStandardMaterial color="#EBDDA4" wireframe /></Box>
        <Box args={[0.5, 2.0, 0.5]} position={[0, -0.2, 0]}><meshStandardMaterial color="#EBDDA4" wireframe /></Box>
        <Box args={[0.5, 3.0, 0.5]} position={[1, 0.3, 0]}><meshStandardMaterial color="#EBDDA4" wireframe /></Box>
        <Sphere args={[0.2, 16, 16]} position={[1, 2.2, 0]}><meshStandardMaterial color="#EBDDA4" /></Sphere>
      </group>

      {/* NETWORK */}
      <group ref={networkRef} scale={0}>
        <Sphere args={[0.7, 32, 32]}><meshStandardMaterial color="#EBDDA4" wireframe /></Sphere>
        {[...Array(8)].map((_, i) => (
          <group key={i} rotation={[0, 0, (i / 8) * Math.PI * 2]}>
            <Cylinder args={[0.02, 0.02, 1.8]} position={[0, 0.9, 0]}><meshStandardMaterial color="#EBDDA4" opacity={0.6} transparent /></Cylinder>
            <Sphere args={[0.12, 16, 16]} position={[0, 1.8, 0]}><meshStandardMaterial color="#EBDDA4" /></Sphere>
          </group>
        ))}
      </group>

      {/* GLOBAL */}
      <group ref={globalRef} scale={0}>
        <Sphere args={[1.0, 32, 32]}><meshStandardMaterial color="#EBDDA4" wireframe /></Sphere>
        <Torus args={[1.6, 0.04, 16, 100]} rotation={[Math.PI / 4, 0, 0]}><meshStandardMaterial color="#EBDDA4" /></Torus>
        <Torus args={[1.6, 0.04, 16, 100]} rotation={[-Math.PI / 4, 0, 0]}><meshStandardMaterial color="#EBDDA4" /></Torus>
      </group>
    </group>
  );
};

export default function Scene({ activeStep }) {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <AnimatedShapes activeStep={activeStep} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}