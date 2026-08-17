import { motion } from 'motion/react';

export default function SmellSimulation() {
  return (
    <section className="relative py-48 overflow-hidden bg-brand-green text-white flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.5, duration: 1 }}
          className="font-display font-black text-[5rem] md:text-[8rem] lg:text-[12rem] uppercase leading-[0.8] tracking-tighter"
        >
          Hear the <br/>
          <span className="text-brand-orange">sizzle.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="font-sans text-xl md:text-3xl font-bold mt-12 max-w-3xl mx-auto leading-tight"
        >
          Dropped fresh into hot oil. Crispy on the outside, fluffy and green on the inside. Every. Single. Order.
        </motion.p>
      </div>
    </section>
  );
}
