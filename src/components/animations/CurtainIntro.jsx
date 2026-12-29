import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { business } from '../../data/business';

// Plays on every fresh page reload, but doesn't replay when navigating back to Home via SPA links.
let hasPlayedInCurrentLoad = false;

export default function CurtainIntro({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  // Initialize synchronously so the curtains cover the navbar on the very first paint (zero flash).
  const [visible, setVisible] = useState(
    () => !hasPlayedInCurrentLoad && !shouldReduceMotion
  );
  const [opening, setOpening] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const finishIntro = useCallback(() => {
    hasPlayedInCurrentLoad = true;
    setVisible(false);
    document.body.style.overflow = '';
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (shouldReduceMotion) {
      finishIntro();
      return;
    }

    if (hasPlayedInCurrentLoad) {
      setVisible(false);
      if (onComplete) onComplete();
      return;
    }

    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    document.body.style.overflow = 'hidden';

    const openDelay = mobile ? 550 : 950;
    const endDelay = mobile ? 1450 : 2250;

    const openTimer = window.setTimeout(() => setOpening(true), openDelay);
    const closeTimer = window.setTimeout(() => finishIntro(), endDelay);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(closeTimer);
      document.body.style.overflow = '';
    };
  }, [shouldReduceMotion, finishIntro, onComplete]);

  const curtainDuration = isMobile ? 0.75 : 1.15;

  const curtainContent = (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Utopian Bakery opening introduction"
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          {/* Left velvet burgundy curtain */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 border-r border-[#B9935A]/30"
            style={{
              background:
                'linear-gradient(105deg, #240D15 0%, #35151F 62%, #471C2A 100%)',
              boxShadow: 'inset -18px 0 40px rgba(0, 0, 0, 0.38)',
            }}
            initial={{ x: '0%' }}
            animate={{ x: opening ? '-100%' : '0%' }}
            transition={{
              duration: curtainDuration,
              ease: [0.76, 0, 0.24, 1],
            }}
          />

          {/* Right velvet burgundy curtain */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 border-l border-[#B9935A]/30"
            style={{
              background:
                'linear-gradient(255deg, #240D15 0%, #35151F 62%, #471C2A 100%)',
              boxShadow: 'inset 18px 0 40px rgba(0, 0, 0, 0.38)',
            }}
            initial={{ x: '0%' }}
            animate={{ x: opening ? '100%' : '0%' }}
            transition={{
              duration: curtainDuration,
              ease: [0.76, 0, 0.24, 1],
            }}
          />

          {/* Subtle champagne-gold center light & brand mark */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 text-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: opening ? 0 : 1,
              scale: opening ? 1.03 : 1,
            }}
            transition={{ duration: opening ? 0.38 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              aria-hidden="true"
              className="mb-5 h-px w-20 bg-gradient-to-r from-transparent via-[#D4B584] to-transparent"
            />
            <span className="font-sans-ui text-[0.68rem] tracking-[0.38em] uppercase text-[#D4B584]/90">
              Artisan Patisserie &middot; Kolkata
            </span>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-medium tracking-[0.2em] uppercase text-[#F5EBDD]">
              {business.name}
            </h1>
            <p className="mt-3 font-serif-accent italic text-[0.95rem] text-[#D4B584]/90">
              {business.tagline}
            </p>
            <div
              aria-hidden="true"
              className="mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#D4B584] to-transparent"
            />
          </motion.div>

          {/* Accessible Skip Intro button */}
          <button
            type="button"
            onClick={finishIntro}
            className="absolute bottom-8 right-6 z-20 rounded-sm border border-[#D4B584]/45 bg-[#240D15]/70 px-4 py-2 font-sans-ui text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#F5EBDD] backdrop-blur-sm transition-colors hover:border-[#D4B584] hover:bg-[#35151F] focus:outline-none focus:ring-2 focus:ring-[#D4B584] sm:right-10 cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(curtainContent, document.body);
}
