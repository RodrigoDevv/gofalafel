import { motion } from 'motion/react';
import { useState } from 'react';
import Modal from './Modal';

export default function OurStory() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-32 bg-brand-orange text-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase tracking-tighter leading-none mb-8">
              Our <br/>
              <span className="text-bg-dark">Roots.</span>
            </h2>
            <p className="font-sans text-xl font-medium text-white/90 mb-6">
              It started with a family recipe passed down through generations. No shortcuts, no compromises. Just honest, authentic flavors that bring people together.
            </p>
            <p className="font-sans text-xl font-medium text-white/90 mb-12">
              Today, we're on a mission to share that same feeling of home with every wrap, bowl, and bite.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="inline-block px-8 py-4 bg-bg-dark text-white font-display font-bold text-xl uppercase tracking-wide hover:bg-brand-green transition-colors duration-300 rounded-full"
            >
              Read the full story
            </motion.button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-square lg:aspect-[4/3] rounded-[3rem] overflow-hidden relative group"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                y: ["0%", "2%", "0%"]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-full h-[110%] -top-[5%] relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop" 
                alt="Our heritage" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Our Roots">
        <div className="space-y-6 font-sans text-lg text-text-main dark:text-white/80 leading-relaxed">
          <p>
            Our story begins in a small kitchen, where the scent of cumin, coriander, and freshly ground chickpeas filled the air. It wasn't just about making food; it was about preserving a heritage.
          </p>
          <p>
            For generations, our family perfected the art of the falafel. The secret wasn't just in the spices, but in the process—soaking the chickpeas overnight, grinding them to the perfect consistency, and frying them until they achieved that unmistakable golden crunch.
          </p>
          <p>
            When we opened our first location, we had one goal: to share this authentic experience with our community. We refused to cut corners. No pre-made mixes, no artificial preservatives. Just real, honest ingredients prepared fresh every single day.
          </p>
          <p>
            Today, as we grow, our commitment remains unchanged. Every wrap we roll and every bowl we build is a tribute to those early days in the kitchen. We're not just serving falafel; we're sharing a piece of our history.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop" 
            alt="Making falafel" 
            className="w-full h-64 object-cover rounded-2xl mt-8"
            referrerPolicy="no-referrer"
          />
        </div>
      </Modal>
    </section>
  );
}
