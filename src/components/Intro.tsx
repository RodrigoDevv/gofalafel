import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 700);
    const t2 = setTimeout(() => setStep(2), 1400);
    const t3 = setTimeout(() => {
      onComplete();
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-dark"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="overflow-hidden flex items-center justify-center h-full w-full">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.h1 
              key="fresh"
              className="font-display font-black text-6xl md:text-8xl lg:text-[11rem] text-brand-green uppercase tracking-tighter absolute"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              Fresh.
            </motion.h1>
          )}
          {step === 1 && (
            <motion.h1 
              key="green"
              className="font-display font-black text-6xl md:text-8xl lg:text-[11rem] text-brand-orange uppercase tracking-tighter absolute"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              Green.
            </motion.h1>
          )}
          {step === 2 && (
            <motion.div 
              key="gofalafel"
              className="absolute flex items-center justify-center"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <img 
                src="https://i.postimg.cc/QtXfrdKg/gofalafel.png" 
                alt="gofalafel logo" 
                className="h-24 md:h-32 lg:h-48 object-contain brightness-0 invert" 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
