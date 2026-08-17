import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Intro from './components/Intro';
import { CartProvider } from './context/CartContext';
import Cart from './components/Cart';
import CustomCursor from './components/CustomCursor';

import Home from './pages/Home';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Franchise from './pages/Franchise';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isEvening, setIsEvening] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check local time to set initial mode (optional, but requested Day/Night mode)
    const hour = new Date().getHours();
    if (hour >= 17 || hour < 6) {
      setIsEvening(true);
    }
  }, []);

  useEffect(() => {
    if (isEvening) {
      document.body.classList.add('evening-mode');
    } else {
      document.body.classList.remove('evening-mode');
    }
  }, [isEvening]);

  const toggleEvening = () => setIsEvening(!isEvening);

  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          <AnimatePresence mode="wait">
            {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
          </AnimatePresence>

          <Navbar isEvening={isEvening} toggleEvening={toggleEvening} />
          <Cart />
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/franchise" element={<Franchise />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
              </Routes>
            </AnimatePresence>
          </div>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}
