import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function Newsletter() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <section className="py-32 md:py-48 bg-brand-orange text-white">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.85] mb-8">
              Stay in <br/>
              <span className="text-bg-dark">the loop.</span>
            </h2>
          <p className="font-sans text-xl md:text-2xl font-medium text-white/90 max-w-2xl mx-auto mb-12">
            Secret menu items, new locations, and free falafel on your birthday. Drop your email below.
          </p>
          
          {isSubscribed ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-brand-green text-white p-6 rounded-3xl inline-block"
            >
              <h3 className="font-display font-black text-3xl uppercase tracking-tight mb-2">You're on the list!</h3>
              <p className="font-sans text-lg font-medium">Keep an eye on your inbox for the good stuff.</p>
            </motion.div>
          ) : (
            <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/10 border-4 border-white/20 rounded-full py-5 px-8 text-white placeholder:text-white/50 font-bold text-lg focus:outline-none focus:border-bg-dark transition-colors"
                required
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-10 py-5 bg-bg-dark text-white font-display font-bold text-xl uppercase tracking-wide hover:bg-brand-green transition-colors duration-300 rounded-full w-full sm:w-auto shrink-0"
              >
                Subscribe
              </motion.button>
            </form>
          )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
