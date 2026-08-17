import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState('View');
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  const outerSpringConfig = { damping: 25, stiffness: 150 };
  const outerX = useSpring(mouseX, outerSpringConfig);
  const outerY = useSpring(mouseY, outerSpringConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16); // 32px diameter / 2
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const buttonOrLink = target.closest('button') || target.closest('a');
      const interactiveEl = target.closest('[data-cursor]');
      
      if (interactiveEl) {
        setIsHovering(true);
        setHoverText(interactiveEl.getAttribute('data-cursor') || 'View');
      } else if (buttonOrLink) {
        setIsHovering(true);
        setHoverText(buttonOrLink.tagName.toLowerCase() === 'a' ? 'Go' : 'Click');
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  // Only render on desktop to avoid issues on mobile devices
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const checkIsDesktop = () => setIsDesktop(window.innerWidth > 768);
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  if (!isDesktop) return null;

  return (
    <>
      {/* Outer cursor circle */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-orange/50 backdrop-blur-sm pointer-events-none z-[9999] hidden md:block"
        style={{
          x: outerX,
          y: outerY,
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      {/* Inner cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-brand-orange pointer-events-none z-[9999] hidden md:flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-widest whitespace-nowrap shadow-xl"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isHovering ? 3.5 : 0.25,
          opacity: 1,
        }}
        transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 25 }}
      >
        {isHovering && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 0.3 }} // scale down text to reverse the container scale (1/3.5 ≈ 0.28)
            className="absolute"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
