import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function TheCraft() {
  return (
    <section id="craft" className="py-32 bg-brand-green text-white overflow-hidden rounded-[3rem] mx-4 md:mx-12 my-12">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square lg:aspect-[4/3] overflow-hidden rounded-3xl"
          >
            <img 
              src="https://i.pinimg.com/736x/79/cd/96/79cd96ca4397c54af1ef9aa844a28422.jpg" 
              alt="Fresh ingredients" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl"
          >
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter mb-8 leading-[0.9]">
              100% Plant-Based.<br/>
              <span className="text-brand-orange">100% Fresh.</span>
            </h2>
            
            <div className="space-y-6 font-sans text-lg md:text-xl font-medium leading-relaxed text-white/90">
              <p>
                We don't do shortcuts. Our falafel is made from scratch every single morning using dried chickpeas soaked overnight, never from a can.
              </p>
              <p>
                Packed with massive bunches of fresh parsley, coriander, and our secret blend of Middle Eastern spices, then fried to order so it's perfectly crispy on the outside and fluffy green on the inside.
              </p>
            </div>

            <div className="mt-12">
              <Link 
                to="/#menu" 
                className="inline-block bg-white text-brand-green font-display font-bold text-xl uppercase tracking-wide px-8 py-4 rounded-full hover:bg-brand-orange hover:text-white transition-colors duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Taste the difference
                </motion.div>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
