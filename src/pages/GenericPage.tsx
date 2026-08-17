import React from 'react';
import { motion } from 'motion/react';

export default function GenericPage({ title, content }: { title: string, content: React.ReactNode }) {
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
          {title}
        </h1>
        <div className="font-sans text-lg text-white/80 space-y-6 leading-relaxed">
          {content}
        </div>
      </div>
    </motion.main>
  );
}
