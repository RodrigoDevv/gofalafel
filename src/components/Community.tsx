import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Community() {
  return (
    <section className="py-32 md:py-48 bg-bg-light dark:bg-bg-dark">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center max-w-5xl mx-auto mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-black text-6xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tighter uppercase mb-8 text-text-main dark:text-white"
          >
            Fast. Fresh. <br/>
            <span className="text-brand-orange">For Everyone.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-sans text-xl md:text-2xl font-medium text-text-main/70 dark:text-white/70 max-w-3xl mx-auto"
          >
            Whether you're grabbing a quick wrap on your lunch break or sitting down for a massive mezze spread with friends, gofalafel is your spot.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-8 aspect-[16/9] md:aspect-auto md:h-[700px] overflow-hidden rounded-[3rem] relative"
          >
            <motion.img 
              animate={{ scale: [1, 1.05, 1], y: ["0%", "5%", "0%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop" 
              alt="People enjoying food" 
              className="w-full h-[110%] object-cover absolute -top-[5%]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="md:col-span-4 flex flex-col gap-6 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="aspect-[4/5] overflow-hidden rounded-[3rem] relative"
            >
              <motion.img 
                animate={{ scale: [1, 1.05, 1], y: ["0%", "5%", "0%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" 
                alt="Restaurant interior" 
                className="w-full h-[110%] object-cover absolute -top-[5%]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 bg-brand-green text-white p-10 md:p-14 flex flex-col justify-center rounded-[3rem]"
            >
              <h3 className="font-display font-black text-4xl uppercase tracking-tight mb-6">Good Vibes Only</h3>
              <p className="font-sans text-lg font-medium opacity-90 leading-relaxed mb-10">
                Loud music, bright colors, and the smell of fresh falafel frying. It's chaotic in the best way possible.
              </p>
              <Link 
                to="/#locations" 
                className="inline-block bg-white dark:bg-bg-dark text-brand-green font-display font-bold text-lg uppercase tracking-wide px-8 py-4 rounded-full hover:bg-brand-orange hover:text-white dark:hover:text-white transition-colors duration-300 self-start"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Join the party
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
