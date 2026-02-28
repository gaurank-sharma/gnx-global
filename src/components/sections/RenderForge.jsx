import { motion } from 'framer-motion';

export default function RenderForge() {
  return (
    <section className="py-32 px-12 bg-neutral-950 text-white flex flex-col items-center">
      <div className="max-w-4xl w-full text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-6">Introducing <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">RenderForge</span></h2>
        <p className="text-xl text-gray-400">
          Need a stunning digital presence yesterday? Input your brand details below. Our automated engine generates high-end, template-based architectures in real-time, delivering premium quality at unmatched speeds.
        </p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-2xl bg-black border border-white/10 p-10 rounded-3xl shadow-2xl"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Brand Name</label>
            <input type="text" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-white transition-colors" placeholder="e.g. Apex Innovations" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Industry</label>
              <input type="text" className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-white focus:outline-none focus:border-white transition-colors" placeholder="e.g. Real Estate" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Primary Color</label>
              <input type="color" className="w-full h-14 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer" />
            </div>
          </div>
          <button className="w-full py-4 mt-4 bg-white text-black font-bold rounded-xl hover:bg-gray-300 transition-colors">
            Forge My Website
          </button>
        </div>
      </motion.form>
    </section>
  );
}