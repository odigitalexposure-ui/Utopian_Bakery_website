import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingActions from '../common/FloatingActions';
import ScrollProgress from '../animations/ScrollProgress';
import GoldLeafRain from '../animations/GoldLeafRain';
import LuxuryCursor from '../animations/LuxuryCursor';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF8] text-[#30231F]">
      <LuxuryCursor />
      <GoldLeafRain />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        {shouldReduceMotion ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
