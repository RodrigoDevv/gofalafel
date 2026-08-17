import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function ParallaxMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -1000]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-1000, 0]);
  const x3 = useTransform(scrollYProgress, [0, 1], [0, -1000]);

  const words = ["FALAFEL", "HUMMUS", "HALLOUMI", "SALAD", "PITA", "JUICE", "BAKLAVA"];
  
  return (
    <section ref={containerRef} className="py-24 bg-brand-orange text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      
      <div className="flex flex-col gap-8 lg:gap-12 relative z-10 w-[200%] sm:w-[150%] md:w-max">
        
        <motion.div style={{ x: x1 }} className="flex gap-12 items-center whitespace-nowrap px-10">
          {[...words, ...words, ...words].map((word, i) => (
            <div key={`row1-${i}`} className="flex items-center gap-12">
              <span className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter opacity-90">{word}</span>
              <span className="text-4xl text-brand-green">★</span>
            </div>
          ))}
        </motion.div>

        <motion.div style={{ x: x2 }} className="flex gap-12 items-center whitespace-nowrap px-10">
          {[...words, ...words, ...words].reverse().map((word, i) => (
            <div key={`row2-${i}`} className="flex items-center gap-12">
              <span className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: '2px white' }}>{word}</span>
              <span className="text-4xl text-bg-dark">★</span>
            </div>
          ))}
        </motion.div>

        <motion.div style={{ x: x3 }} className="flex gap-12 items-center whitespace-nowrap px-10">
          {[...words, ...words, ...words].map((word, i) => (
            <div key={`row3-${i}`} className="flex items-center gap-12">
              <span className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter opacity-90">{word}</span>
              <span className="text-4xl text-brand-green">★</span>
            </div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
