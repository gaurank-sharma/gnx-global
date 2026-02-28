import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

// The 3D Particle Field
const ParticleField = (props) => {
  const ref = useRef();
  // Generate 5000 random coordinates inside a sphere
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

  useFrame((state, delta) => {
    // Slowly rotate the entire field
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial transparent color="#ffffff" size={0.005} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  );
};

export default function Hero3D() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleField />
        </Canvas>
      </div>

      {/* 2D Overlay Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="z-10 text-center pointer-events-none"
      >
        <h1 className="text-7xl md:text-9xl font-black text-white mix-blend-difference tracking-tighter">
          BEYOND DIGITAL.
        </h1>
        <p className="mt-6 text-xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto">
          Welcome to GNX Global. Enter a new dimension of immersive design, 3D modeling, and brand expansion.
        </p>
      </motion.div>
    </section>
  );
}