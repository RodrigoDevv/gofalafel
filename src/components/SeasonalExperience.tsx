import { motion } from 'motion/react';

export default function SeasonalExperience() {
  return (
    <section className="relative py-32 overflow-hidden bg-brand-orange text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9]"
          >
            Fresh Additions. <br/>
            <span className="text-bg-dark">Bold Flavors.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer bg-white dark:bg-bg-dark text-text-main dark:text-white rounded-[3rem] p-6 lg:p-10"
          >
            <div className="overflow-hidden aspect-[4/3] mb-8 rounded-3xl">
              <motion.img 
                src="https://i.pinimg.com/1200x/e5/be/e1/e5bee1ec0c6f7520d676adbc49120c83.jpg" 
                alt="Spicy Shatta Sauce"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-display font-black text-4xl mb-3 uppercase tracking-tight text-brand-orange">Spicy Shatta</h3>
            <p className="font-sans text-lg font-medium text-text-main/80 dark:text-white/80">Our fiery, fermented chili sauce. Not for the faint-hearted, but essential for the brave.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group cursor-pointer bg-bg-dark dark:bg-white/10 text-white rounded-[3rem] p-6 lg:p-10 md:mt-24"
          >
            <div className="overflow-hidden aspect-[4/3] mb-8 rounded-3xl">
              <motion.img 
                src="https://i.pinimg.com/736x/76/26/c0/7626c085a8811892059101b101895924.jpg" 
                alt="Pickled Turnips"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-display font-black text-4xl mb-3 uppercase tracking-tight text-brand-green">Pink Pickles</h3>
            <p className="font-sans text-lg font-medium text-white/80">Crunchy, tangy, and neon pink. The perfect acidic cut through our rich tahini.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
