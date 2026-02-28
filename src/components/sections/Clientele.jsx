import { motion } from 'framer-motion';

const clients = [
  "Apex Architecture", 
  "Zenith Real Estate", 
  "Lumina Interiors", 
  "Quantum Tech", 
  "Elevate E-commerce", 
  "Nexus Ventures"
];

export default function Clientele() {
  return (
    <section className="py-24 bg-black overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Trusted by <span className="text-gray-500">Industry Leaders</span>
        </h2>
      </div>
      
      {/* Infinite Scroll Container */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div
          className="flex space-x-16 whitespace-nowrap px-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {/* We repeat the array multiple times to create a seamless loop */}
          {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
            <div 
              key={index} 
              className="text-4xl md:text-6xl font-black text-transparent [-webkit-text-stroke:1px_gray] hover:[-webkit-text-stroke:1px_white] transition-all cursor-default opacity-50 hover:opacity-100"
            >
              {client}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}