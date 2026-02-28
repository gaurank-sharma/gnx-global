import { motion } from 'framer-motion';
import Scene from './Scene';

export default function Hero() {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-between min-h-screen px-8 lg:px-24">
      {/* 2D Animated Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full lg:w-1/2 z-10 space-y-6 pt-20 lg:pt-0"
      >
        <motion.h1 
          className="text-6xl lg:text-8xl font-extrabold tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          GNX <span className="text-gray-500">GLOBAL</span>
        </motion.h1>
        
        <motion.p 
          className="text-xl lg:text-2xl text-gray-400 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Grow and expand with us globally. We elevate your digital presence through elite design, 3D modeling, and strategic marketing.
        </motion.p>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
        >
          Partner With Us
        </motion.button>
      </motion.div>

      {/* 3D Canvas Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.2 }}
        className="w-full lg:w-1/2 h-[50vh] lg:h-screen absolute lg:relative bottom-0 right-0 opacity-50 lg:opacity-100"
      >
        <Scene />
      </motion.div>
    </section>
  );
}