import { motion } from 'framer-motion';

export default function AboutContact() {
  return (
    <section className="py-32 px-8 lg:px-24 bg-neutral-950 text-white flex flex-col lg:flex-row gap-16 items-center">
      {/* About Section */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:w-1/2 space-y-8"
      >
        <h2 className="text-5xl font-extrabold">Who We Are</h2>
        <p className="text-xl text-gray-400 leading-relaxed">
          GNX Global is more than an agency. We are a digital architecture firm. We blend bleeding-edge 3D technologies, intuitive UI/UX, and data-driven marketing to craft digital experiences that defy the ordinary. 
        </p>
        <p className="text-xl text-gray-400 leading-relaxed">
          Our mission is simple: to help your business grow and expand globally with a presence that cannot be ignored.
        </p>
      </motion.div>

      {/* Contact Form */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:w-1/2 w-full bg-black border border-white/10 p-10 rounded-3xl shadow-2xl"
      >
        <h3 className="text-3xl font-bold mb-8">Let's Talk</h3>
        <form className="space-y-8">
          <div>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-white transition-colors" 
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-white transition-colors" 
            />
          </div>
          <div>
            <textarea 
              placeholder="Tell us about your project..." 
              rows="4" 
              className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
            ></textarea>
          </div>
          <button 
            type="button" 
            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors w-full"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
}