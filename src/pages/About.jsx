import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    { number: "150+", label: "Global Projects" },
    { number: "40+", label: "3D Architectures" },
    { number: "99%", label: "Client Retention" },
  ];

  return (
    <section className="min-h-screen bg-black text-white px-8 lg:px-24 py-32 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: Massive Typography */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:w-1/2 space-y-8"
        >
          <motion.h4 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-mono tracking-widest text-sm uppercase"
          >
            Behind GNX Global
          </motion.h4>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter leading-tight">
            We don't just build websites. <br />
            <span className="text-[#EBDDA4]">We engineer realities.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            GNX Global is a collective of digital architects. We merge bleeding-edge 2D design with immersive 3D modeling and aggressive marketing strategies to scale businesses globally.
          </p>
        </motion.div>

        {/* Right Side: Animated Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + (index * 0.2), duration: 0.6 }}
              className="p-8 border border-white/10 bg-neutral-950 rounded-3xl hover:border-gray-500 transition-colors"
            >
              <h3 className="text-5xl font-black mb-2">{stat.number}</h3>
              <p className="text-gray-400 font-medium tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}