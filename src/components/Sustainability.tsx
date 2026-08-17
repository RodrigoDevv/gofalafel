import { motion } from 'motion/react';
import { Leaf, Recycle, Globe } from 'lucide-react';

export default function Sustainability() {
  const features = [
    { icon: <Leaf size={40} />, title: "100% Plant-Based", desc: "Better for you, better for the planet. No compromises." },
    { icon: <Recycle size={40} />, title: "Zero Waste Packaging", desc: "Everything you touch can be composted or recycled." },
    { icon: <Globe size={40} />, title: "Local Sourcing", desc: "We work with local farmers to keep our footprint tiny." }
  ];

  return (
    <section className="py-32 bg-bg-dark text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter mb-20"
        >
          Give a <span className="text-brand-green">Damn.</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center mb-8">
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-2xl uppercase tracking-wide mb-4">{f.title}</h3>
              <p className="font-sans text-lg text-white/70 font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
