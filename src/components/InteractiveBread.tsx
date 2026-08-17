import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const ingredients = [
  { id: 'chickpeas', name: 'Soaked Chickpeas', desc: 'Never canned. Soaked for 24 hours for the perfect texture.', x: '30%', y: '40%' },
  { id: 'herbs', name: 'Fresh Herbs', desc: 'Mountains of parsley and coriander give us our signature green center.', x: '70%', y: '30%' },
  { id: 'spices', name: 'Secret Spices', desc: 'Cumin, coriander seed, and a hint of chili.', x: '50%', y: '70%' },
  { id: 'sesame', name: 'Sesame Seeds', desc: 'For that extra nutty crunch on the outside.', x: '80%', y: '60%' }
];

export default function InteractiveBread() {
  const [activeIngredient, setActiveIngredient] = useState<string | null>(null);

  return (
    <section className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-black text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-text-main dark:text-white leading-none"
        >
          Inside the <br/>
          <span className="text-brand-green">Perfect Falafel</span>
        </motion.h2>
      </div>

      <div className="relative max-w-4xl mx-auto aspect-square md:aspect-[16/9]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full h-full relative"
        >
          <motion.div
             animate={{ y: [-15, 15, -15], rotate: [-1, 1, -1] }}
             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
             className="w-full h-full relative"
          >
            <img 
              src="https://i.pinimg.com/736x/d6/ec/57/d6ec57a28781897f18824e604061f05a.jpg" 
              alt="Inside a falafel" 
              className="w-full h-full object-cover rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30 rounded-[3rem]" />

            {ingredients.map((ing) => (
              <div 
                key={ing.id}
                className="absolute"
                style={{ left: ing.x, top: ing.y }}
              >
                <motion.button 
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setActiveIngredient(activeIngredient === ing.id ? null : ing.id)}
                  className="relative z-10 w-10 h-10 md:w-14 md:h-14 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white"
                >
                  <Plus size={24} className={`transition-transform duration-300 ${activeIngredient === ing.id ? 'rotate-45' : ''}`} />
                </motion.button>
                
                <AnimatePresence>
                  {activeIngredient === ing.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 bg-white dark:bg-bg-dark p-5 rounded-2xl shadow-2xl z-20 border-2 border-brand-green"
                    >
                      <h5 className="font-display font-bold text-xl mb-2 text-text-main dark:text-white uppercase">{ing.name}</h5>
                      <p className="font-sans text-sm font-medium text-text-main/70 dark:text-white/70">{ing.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
