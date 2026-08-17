import React, { useState } from 'react';
import { motion } from 'motion/react';
import Modal from './Modal';

export default function Catering() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
    }, 3000);
  };

  return (
    <section className="py-32 bg-white dark:bg-bg-dark text-bg-dark dark:text-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
              Feed the <br/>
              <span className="text-brand-orange">Masses.</span>
            </h2>
            <p className="font-sans text-xl font-medium text-bg-dark/70 dark:text-white/70 mb-10 max-w-lg">
              Office lunches, weddings, or just a really big Tuesday. We bring the pita, the falafel, and the vibes directly to you.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-5 bg-bg-dark dark:bg-white text-white dark:text-bg-dark font-display font-bold text-xl uppercase tracking-wide hover:bg-brand-green dark:hover:bg-brand-green dark:hover:text-white transition-colors duration-300 rounded-full"
            >
              Book Catering
            </motion.button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden"
          >
            <motion.img 
              animate={{ scale: [1, 1.05, 1], y: ["0%", "5%", "0%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              src="https://i.pinimg.com/736x/90/b8/e2/90b8e2092a439e79a8644dfcf56089ca.jpg" 
              alt="Catering spread" 
              className="w-full h-[110%] object-cover absolute -top-[5%]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Book Catering">
        {isSubmitted ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-display font-black text-3xl text-brand-green uppercase tracking-tight mb-4">Request Received!</h3>
            <p className="font-sans text-lg text-text-main/70 dark:text-white/70">
              Our catering team will be in touch within 24 hours to discuss your event.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-sm font-bold text-text-main/70 dark:text-white/70 uppercase tracking-wider mb-2">Name</label>
                <input required type="text" className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-orange rounded-xl outline-none transition-colors dark:text-white" placeholder="John Doe" />
              </div>
              <div>
                <label className="block font-sans text-sm font-bold text-text-main/70 dark:text-white/70 uppercase tracking-wider mb-2">Email</label>
                <input required type="email" className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-orange rounded-xl outline-none transition-colors dark:text-white" placeholder="john@example.com" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-sm font-bold text-text-main/70 dark:text-white/70 uppercase tracking-wider mb-2">Event Date</label>
                <input required type="date" className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-orange rounded-xl outline-none transition-colors dark:text-white" />
              </div>
              <div>
                <label className="block font-sans text-sm font-bold text-text-main/70 dark:text-white/70 uppercase tracking-wider mb-2">Guest Count</label>
                <input required type="number" min="10" className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-orange rounded-xl outline-none transition-colors dark:text-white" placeholder="50" />
              </div>
            </div>
            <div>
              <label className="block font-sans text-sm font-bold text-text-main/70 dark:text-white/70 uppercase tracking-wider mb-2">Event Details</label>
              <textarea required rows={4} className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-transparent focus:border-brand-orange rounded-xl outline-none transition-colors dark:text-white resize-none" placeholder="Tell us about your event..."></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-brand-orange text-white rounded-full font-display font-bold text-xl uppercase tracking-wide hover:bg-brand-green transition-colors">
              Submit Request
            </button>
          </form>
        )}
      </Modal>
    </section>
  );
}
