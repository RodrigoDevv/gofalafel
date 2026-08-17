import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar({ isEvening, toggleEvening }: { isEvening: boolean, toggleEvening: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, setIsCartOpen } = useCart();

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out flex justify-center ${
          isScrolled ? 'pt-4' : 'pt-6 md:pt-8'
        }`}
      >
        <div className={`w-full max-w-7xl mx-4 md:mx-8 px-6 py-4 flex justify-between items-center transition-all duration-500 rounded-full ${
          isScrolled 
            ? isEvening 
              ? 'bg-bg-dark/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/10' 
              : 'bg-white/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-black/5'
            : 'bg-transparent'
        }`}>
          <Link to="/" className="flex items-center transition-transform duration-300 hover:scale-105">
            <img 
              src="https://i.postimg.cc/5NxQqFdw/goflfl-(1).png" 
              alt="go falafel logo" 
              className="h-8 md:h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          <div className={`hidden md:flex items-center space-x-8 font-display font-bold text-sm uppercase tracking-widest transition-colors duration-300 ${isEvening ? 'text-white' : 'text-bg-dark'}`}>
            <Link to="/#menu" className="hover:text-brand-green transition-colors">Menu</Link>
            <Link to="/#craft" className="hover:text-brand-green transition-colors">Process</Link>
            <Link to="/#locations" className="hover:text-brand-green transition-colors">Locations</Link>

            <div className="flex items-center gap-4 pl-4 border-l border-current/20">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleEvening}
                className="p-2 rounded-full hover:bg-current/10 transition-colors"
                aria-label="Toggle Day/Night Mode"
              >
                {isEvening ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCartOpen(true)}
                className="p-2 rounded-full hover:bg-current/10 transition-colors relative"
                aria-label="Open Cart"
              >
                <ShoppingBag size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center translate-x-1/4 -translate-y-1/4">
                    {cartItemCount}
                  </span>
                )}
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="px-6 py-2.5 rounded-full font-bold transition-colors bg-brand-orange text-white hover:bg-brand-green"
              >
                Order Now
              </motion.button>
            </div>
          </div>

          <button onClick={() => setIsMobileMenuOpen(true)} className={`md:hidden transition-colors duration-300 ${isEvening ? 'text-white' : 'text-bg-dark'}`}>
            <Menu size={28} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed inset-0 z-[60] flex flex-col ${isEvening ? 'bg-bg-dark text-bg-light' : 'bg-brand-orange text-white'}`}
          >
            <div className="p-6 flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><X size={32} /></button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 space-y-8 font-display font-black text-5xl uppercase tracking-tighter">
              <Link to="/#menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-green transition-colors">Menu</Link>
              <Link to="/#craft" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-green transition-colors">Process</Link>
              <Link to="/#locations" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-green transition-colors">Locations</Link>
              
              <div className="flex items-center gap-6 mt-12">
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { toggleEvening(); setIsMobileMenuOpen(false); }} 
                  className="p-4 bg-white/10 rounded-full"
                >
                  {isEvening ? <Sun size={32} /> : <Moon size={32} />}
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }} 
                  className="p-4 bg-white/10 rounded-full relative"
                >
                  <ShoppingBag size={32} />
                  {cartItemCount > 0 && (
                    <span className="absolute top-0 right-0 w-6 h-6 bg-brand-orange text-white text-xs font-bold rounded-full flex items-center justify-center translate-x-1/4 -translate-y-1/4">
                      {cartItemCount}
                    </span>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
