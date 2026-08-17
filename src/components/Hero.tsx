import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Leaf, MapPin } from 'lucide-react';

import signatureBowlImg from '../assets/images/regenerated_image_1777901022312.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 15 }
  }
};

export default function Hero() {
  return (
    <section className="w-full pt-32 pb-16 px-4 md:px-6 bg-white dark:bg-[#050505] transition-colors duration-500 min-h-[100svh] flex flex-col justify-center">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1600px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr gap-8 md:gap-12 xl:gap-16 lg:h-[calc(100vh-10rem)] lg:min-h-[650px] lg:max-h-[900px]"
      >
        
        {/* Box 1: Main Content Section */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-gray-50 dark:bg-[#111111] rounded-[2rem] lg:rounded-[3rem] p-8 sm:p-12 lg:p-16 flex flex-col justify-between border border-gray-200/50 dark:border-white/5 relative overflow-hidden group min-h-[500px]"
        >
          {/* Subtle gradient background element for depth */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 dark:bg-brand-orange/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none transition-transform duration-1000 group-hover:scale-110" />

          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-brand-green rounded-full animate-pulse shadow-[0_0_12px_rgba(102,176,50,0.8)]" />
              <span className="font-sans font-bold uppercase tracking-widest text-xs lg:text-sm text-text-main/60 dark:text-white/60">
                Now serving in Manchester & London
              </span>
            </div>
            
            <h1 className="font-display font-black text-6xl md:text-[5rem] lg:text-8xl xl:text-[8rem] tracking-tighter leading-[0.85] uppercase text-text-main dark:text-white mt-4">
              Bold.<br/>
              <span className="text-brand-orange">Fresh.</span><br/>
              Falafel.
            </h1>
            
            <p className="font-sans text-lg sm:text-xl lg:text-2xl text-text-main/70 dark:text-white/70 max-w-md font-medium mt-4 leading-relaxed">
              Made fresh from scratch, every single day. 100% plant-based perfection. No shortcuts, just flavour.
            </p>
            <div className="flex justify-center mt-8">
              <Link to="/#menu" className="inline-block">
                <button className="bg-text-main dark:bg-white text-white dark:text-text-main hover:bg-brand-orange dark:hover:bg-brand-orange hover:text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-display font-bold text-xl sm:text-2xl uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-[0_10px_40px_rgba(240,90,40,0.4)] flex items-center gap-3 hover:gap-5 group/btn">
                  Start Order <ArrowRight size={24} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </Link>
            </div>
          </div>

        </motion.div>

        {/* Box 2: Visual Impact Image */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-2 lg:col-span-2 lg:row-span-1 bg-gray-200 dark:bg-[#1a1a1a] rounded-[2rem] lg:rounded-[3rem] overflow-hidden relative group min-h-[350px] shadow-lg"
        >
          <motion.img 
            animate={{ 
              scale: [1, 1.1, 1],
              x: ["0%", "-2%", "0%"],
              y: ["0%", "-2%", "0%"]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            src={signatureBowlImg} 
            alt="Signature Falafel Bowl" 
            className="w-[110%] h-[110%] object-cover ease-out group-hover:scale-110 group-hover:duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />
          
          <div className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10 z-10 pointer-events-none">
            <span className="bg-white text-black px-4 py-2 rounded-full font-bold uppercase text-xs tracking-wider shadow-md inline-block mb-3">
              Most Popular
            </span>
            <h3 className="text-white font-display font-black text-3xl lg:text-4xl uppercase tracking-tight">
              The Classic Bowl
            </h3>
          </div>
        </motion.div>

        {/* Box 3: Vibe & Brand Ethos */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-1 lg:col-span-1 lg:row-span-1 rounded-[2rem] lg:rounded-[3rem] bg-brand-green text-white p-8 flex flex-col items-center justify-center relative overflow-hidden group min-h-[280px] shadow-lg"
        >
          <motion.div 
            animate={{ 
              rotate: [0, -5, 0, 5, 0],
              scale: [1.3, 1.35, 1.3],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 flex flex-col justify-center gap-4 opacity-10 pointer-events-none"
          >
            <span className="text-5xl lg:text-6xl font-black whitespace-nowrap">VEGAN VEGAN VEGAN VEGAN</span>
            <span className="text-5xl lg:text-6xl font-black whitespace-nowrap -ml-12">FRESH FRESH FRESH FRESH</span>
            <span className="text-5xl lg:text-6xl font-black whitespace-nowrap ml-8">DAILY DAILY DAILY DAILY</span>
          </motion.div>

          <div className="relative z-10 flex flex-col items-center text-center gap-5">
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md shadow-inner transition-transform duration-500 group-hover:scale-110"
            >
              <Leaf size={36} className="text-white" strokeWidth={2.5} />
            </motion.div>
            <h3 className="font-display font-black text-3xl xl:text-4xl uppercase tracking-tighter leading-[0.9]">
              100%<br/>Plant-Based
            </h3>
          </div>
        </motion.div>

        {/* Box 4: Utility / Locations */}
        <motion.div 
          variants={itemVariants}
          className="md:col-span-1 lg:col-span-1 lg:row-span-1 rounded-[2rem] lg:rounded-[3rem] bg-brand-orange text-white p-8 flex flex-col justify-between relative overflow-hidden group min-h-[280px] shadow-lg hover:bg-[#e0451a] transition-colors duration-300"
        >
          <Link to="/#locations" className="absolute inset-0 z-20" aria-label="Go to locations page" />
          
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-12 -right-12 opacity-20 group-hover:opacity-30"
          >
            <MapPin size={180} />
          </motion.div>
          
          <div className="relative z-10">
            <motion.div 
              whileHover={{ rotate: 45 }}
              className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner transition-colors duration-300 group-hover:bg-white group-hover:text-brand-orange"
            >
              <ArrowUpRight size={28} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.div>
          </div>

          <div className="relative z-10 mt-auto">
            <div className="text-5xl xl:text-6xl font-display font-black tracking-tighter mb-1 opacity-90 drop-shadow-md">03</div>
            <h3 className="font-sans font-bold text-lg xl:text-xl uppercase tracking-widest mt-2">Find a spot</h3>
            <p className="font-medium opacity-80 mt-1 text-sm lg:text-base">Locate your nearest store</p>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
