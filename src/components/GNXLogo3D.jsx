import React, { useRef, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Center } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// --- CUSTOM 3D ARROW SHAPE ---
// This mathematically draws your exact GNX logo arrow so it becomes a real 3D object
const createArrowShape = () => {
  const shape = new THREE.Shape();
  shape.moveTo(-1.6, -1.2); // Bottom left start
  shape.lineTo(-0.6, -0.2); // Up to first peak
  shape.lineTo(-0.1, -0.7); // Down to valley
  shape.lineTo(1.1, 0.5);   // Up to arrow base
  shape.lineTo(1.5, 0.1);   // Arrow head bottom-right
  shape.lineTo(1.8, 1.4);   // Arrow TIP
  shape.lineTo(0.5, 1.1);   // Arrow head top-left
  shape.lineTo(0.9, 0.7);   // Arrow base left
  shape.lineTo(-0.1, -0.3); // Down to valley (inner line)
  shape.lineTo(-0.6, 0.2);  // Up to peak (inner line)
  shape.lineTo(-1.8, -1.0); // Down to bottom left (inner line)
  shape.lineTo(-1.6, -1.2); // Close shape
  return shape;
};

const Animated3DLogo = () => {
  const globeRef = useRef();
  const arrowRef = useRef();

  // Create the 3D extrusion settings for the arrow
  const arrowShape = useMemo(() => createArrowShape(), []);
  const extrudeSettings = {
    depth: 0.3,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 2,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  };

  // --- ANIMATION SEQUENCE ---
  useGSAP(() => {
    // Create a timeline that loops infinitely
    const tl = gsap.timeline({ repeat: -1 });

    // 1. Globe rotates 360 degrees (Takes 1.5 seconds)
    tl.to(globeRef.current.rotation, {
      y: "+=" + Math.PI * 2, // 360 degrees in radians
      duration: 1.5,
      ease: "power2.inOut"
    })
    
    // 2. Arrow pops UP and EXPANDS (Starts right after globe stops)
    .to(arrowRef.current.position, {
      y: 0.3,
      z: 0.6, // Moves forward in 3D space
      duration: 0.5,
      ease: "power2.out"
    })
    .to(arrowRef.current.scale, {
      x: 1.15, 
      y: 1.15, 
      z: 1.15,
      duration: 0.5,
      ease: "power2.out"
    }, "<") // The "<" means play this at the exact same time as the previous animation
    
    // 3. Arrow settles back DOWN into original position
    .to(arrowRef.current.position, {
      y: 0,
      z: 0.2, // Base Z position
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
    
    // Pause briefly before looping again
    .to({}, { duration: 0.5 });
    
  }, []);

  return (
    <group scale={1.2}>
      {/* --- THE GLOBE --- */}
      <group ref={globeRef}>
        {/* Dark inner sphere */}
        <Sphere args={[1.3, 32, 32]}>
          <meshStandardMaterial color="#261608" roughness={0.5} metalness={0.5} />
        </Sphere>
        {/* Golden wireframe outer sphere */}
        <Sphere args={[1.32, 16, 16]}>
          <meshStandardMaterial color="#DDA750" wireframe={true} wireframeLinewidth={2} />
        </Sphere>
      </group>

      {/* --- THE 3D ARROW --- */}
      <group ref={arrowRef} position={[0, 0, 0.2]}>
        <Center>
          <mesh>
            <extrudeGeometry args={[arrowShape, extrudeSettings]} />
            <meshStandardMaterial 
              color="#EBDDA4" // Golden logo color
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </Center>
      </group>
    </group>
  );
};

// --- RENDER SCENE ---
export default function GNXLogo3D() {
  return (
    // The Canvas acts as the container. Give it a width/height via wrapper div in your Navbar
    <div style={{ width: '80px', height: '80px' }}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        
        {/* Studio Lighting to make the gold pop */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <spotLight position={[-5, 5, 2]} intensity={2} color="#F4E3AD" />
        <pointLight position={[0, -2, 5]} intensity={0.8} color="#DDA750" />
        
        <Animated3DLogo />
        
        {/* Disable controls so the user can't accidentally drag the logo out of view */}
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
}