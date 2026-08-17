import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-bg-dark text-white pt-32 pb-24 px-6 md:px-12"
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display font-black text-5xl md:text-7xl text-brand-orange uppercase mb-12">
          Contact Us
        </h1>
        
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-brand-green/20 border border-brand-green p-8 rounded-2xl text-center"
          >
            <h2 className="text-3xl font-display font-bold text-brand-green mb-4">Message Sent!</h2>
            <p className="text-lg text-white/80">Thank you for reaching out. We'll get back to you as soon as possible.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Name</label>
                <input type="text" id="name" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Email</label>
                <input type="email" id="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Subject</label>
              <input type="text" id="subject" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Message</label>
              <textarea id="message" rows={6} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors resize-none"></textarea>
            </div>
            <button type="submit" className="w-full md:w-auto px-10 py-4 bg-brand-orange text-white font-display font-bold text-xl uppercase tracking-wide hover:bg-brand-green transition-colors duration-300 rounded-full">
              Send Message
            </button>
          </form>
        )}
      </div>
    </motion.main>
  );
}
