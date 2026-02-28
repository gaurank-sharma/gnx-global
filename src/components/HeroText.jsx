import { motion } from 'framer-motion';

export default function HeroText() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    /* Removed pt-32. Changed pb-12 to pb-24 to keep space before the next section. */
    <section className="h-auto flex flex-col pt-4 pb-24 px-8 lg:px-16 xl:px-24">
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col space-y-8 max-w-xl relative z-10"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-6xl lg:text-[5rem] font-extrabold tracking-tighter leading-[1.05] text-white"
        >
          Accelerate Your <br />
          Vision With <br />
          <span className="text-[#EBDDA4]">
            Strategic <br />
            Expansion
          </span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-base md:text-lg text-zinc-400 leading-relaxed pr-4 font-medium"
        >
          We engineer focused, data-driven scaling solutions. By blending elite digital design with key network partnerships, we bridge the gap between your brand and new continents.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 pt-4">
          <button className="px-8 py-4 bg-[#EBDDA4] text-black font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(235,221,164,0.25)]">
            Partner With Us
          </button>
          <button className="px-8 py-4 bg-transparent text-white font-medium rounded-full border border-zinc-700 hover:border-white transition-all duration-300">
            Explore Our Reach
          </button>
        </motion.div>
        
      </motion.div>
    </section>
  );
}