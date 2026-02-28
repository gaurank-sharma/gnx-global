import { motion } from 'framer-motion';

export default function Contact() {
  // Variant for staggering the form fields
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="min-h-screen bg-black text-white px-8 lg:px-24 py-32 flex items-center justify-center">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-20">
        
        {/* Left Side: Text */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 flex flex-col justify-center"
        >
          <h1 className="text-6xl lg:text-8xl font-extrabold tracking-tighter mb-6">
            Let's build <br /> <span className="text-[#EBDDA4]">the future.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-md">
            Whether you need a full digital transformation, custom 3D assets, or a global marketing campaign, our team is ready to execute.
          </p>
          
          <div className="mt-12 space-y-4 text-gray-400">
            <p className="text-lg font-medium text-white">Direct Line</p>
            <p className="hover:text-white transition-colors cursor-pointer">hello@gnxglobal.com</p>
          </div>
        </motion.div>

        {/* Right Side: Animated Form */}
        <motion.div 
          className="lg:w-1/2 w-full bg-neutral-950 border border-white/10 p-10 md:p-16 rounded-[2.5rem]"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <motion.div variants={itemVariants}>
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full bg-transparent border-b border-gray-800 py-4 text-lg text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600"
              />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-gray-800 py-4 text-lg text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600"
              />
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <textarea 
                placeholder="Tell us about your project" 
                rows="4"
                className="w-full bg-transparent border-b border-gray-800 py-4 text-lg text-white focus:outline-none focus:border-white transition-colors placeholder:text-gray-600 resize-none"
              />
            </motion.div>
            
            <motion.button 
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-5 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 transition-colors mt-4"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}