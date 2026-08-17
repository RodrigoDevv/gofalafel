import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import Hero from '../components/Hero';
import SignatureProducts from '../components/SignatureProducts';
import TheCraft from '../components/TheCraft';
import InteractiveBread from '../components/InteractiveBread';
import ParallaxMarquee from '../components/ParallaxMarquee';
import SeasonalExperience from '../components/SeasonalExperience';
import SmellSimulation from '../components/SmellSimulation';
import Community from '../components/Community';
import Catering from '../components/Catering';
import Sustainability from '../components/Sustainability';
import OurStory from '../components/OurStory';
import SocialProof from '../components/SocialProof';
import LocationFinder from '../components/LocationFinder';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <SignatureProducts />
      <TheCraft />
      <InteractiveBread />
      <ParallaxMarquee />
      <SeasonalExperience />
      <SmellSimulation />
      <Community />
      <Catering />
      <Sustainability />
      <OurStory />
      <SocialProof />
      <LocationFinder />
      <Newsletter />
    </motion.main>
  );
}
