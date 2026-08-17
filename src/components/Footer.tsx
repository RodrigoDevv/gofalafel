import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-white py-24">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-1 md:col-span-2"
          >
            <Link to="/">
              <img 
                src="https://i.postimg.cc/5NxQqFdw/goflfl-(1).png" 
                alt="go falafel logo" 
                className="h-12 md:h-16 w-auto object-contain mb-6"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="font-sans text-lg font-medium text-white/60 max-w-sm leading-relaxed">
              Fresh, fast, and 100% plant-based. Making the world a greener place, one wrap at a time.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="font-display font-bold text-2xl uppercase mb-6 text-brand-orange">Explore</h4>
            <ul className="space-y-4 font-sans text-lg font-medium text-white/70">
              <li><Link to="/#menu" className="hover:text-brand-green transition-colors">Menu</Link></li>
              <li><Link to="/#locations" className="hover:text-brand-green transition-colors">Locations</Link></li>
              <li><Link to="/#process" className="hover:text-brand-green transition-colors">Our Process</Link></li>
              <li><Link to="/careers" className="hover:text-brand-green transition-colors">Careers</Link></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="font-display font-bold text-2xl uppercase mb-6 text-brand-orange">Connect</h4>
            <ul className="space-y-4 font-sans text-lg font-medium text-white/70">
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">Instagram</a></li>
              <li><a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">TikTok</a></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact Us</Link></li>
              <li><Link to="/franchise" className="hover:text-brand-green transition-colors">Franchise</Link></li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="pt-12 border-t-4 border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 font-sans text-sm font-bold text-white/40 uppercase tracking-widest"
        >
          <p>&copy; {new Date().getFullYear()} gofalafel. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/privacy" className="hover:text-brand-orange transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-brand-orange transition-colors">Terms</Link>
            <Link to="/cookies" className="hover:text-brand-orange transition-colors">Cookies</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
