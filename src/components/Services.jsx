import { motion } from 'framer-motion';

const servicesList = [
  { title: "Digital Presence", desc: "Command attention across the web with high-performance architectures." },
  { title: "Better Designs", desc: "UI/UX that converts, prioritizing aesthetics and usability." },
  { title: "3D Models", desc: "Immersive 3D assets integrated directly into modern web experiences." },
  { title: "Ads & Marketing", desc: "Data-driven global campaigns built to scale your business." }
];

export default function Services() {
  return (
    <section className="py-24 px-8 lg:px-24 bg-neutral-950">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl lg:text-5xl font-bold mb-16 text-center"
      >
        Our Expertise
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesList.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ y: -10 }}
            className="p-10 border border-gray-800 bg-black rounded-2xl hover:border-gray-500 transition-colors cursor-pointer"
          >
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}