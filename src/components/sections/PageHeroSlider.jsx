import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_SLIDES = [
  {
    src: '/images/hero-poster.jpg',
    alt: 'Dark chocolate truffle celebration cake with glossy ganache pour',
  },
  {
    src: '/images/signature-creations.jpg',
    alt: 'Caramelized Basque cheesecake, Biscoff cheesecake, and ivory celebration cake',
  },
  {
    src: '/images/artisan-finale.jpg',
    alt: 'Handcrafted bakery selection including brownies, blueberry muffins, and glazed donuts',
  },
];

const SLIDE_INTERVAL_MS = 6500;

/**
 * Reusable page header banner with slow crossfading background images
 * sourced from the existing Services page catalogue images.
 */
export default function PageHeroSlider({
  slides = DEFAULT_SLIDES,
  children,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, slides.length]);

  const current = slides[index] || slides[0];

  return (
    <section
      className={`relative overflow-hidden bg-[#35151F] pb-20 pt-36 text-[#FFFDF8] sm:pb-24 sm:pt-40 ${className}`}
    >
      {/* Sliding background images */}
      <div aria-hidden="true" className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            initial={{
              opacity: index === 0 ? 1 : 0,
              scale: shouldReduceMotion ? 1 : 1.03,
            }}
            animate={{
              opacity: 1,
              scale: shouldReduceMotion ? 1 : 1.1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: SLIDE_INTERVAL_MS / 1000 + 1, ease: 'linear' },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

      {/* Rich burgundy/espresso overlay for crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(27, 9, 16, 0.82) 0%, rgba(53, 21, 31, 0.72) 55%, rgba(27, 9, 16, 0.86) 100%)',
        }}
      />

      {/* Foreground page title & description */}
      <div className="section-container relative z-10 text-center">
        {children}

        {/* Subtle slide indicator dots */}
        {slides.length > 1 && (
          <div
            aria-hidden="true"
            className="mt-10 flex items-center justify-center gap-2"
          >
            {slides.map((slide, i) => (
              <span
                key={slide.src}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === index
                    ? 'w-7 bg-[#D4B584]'
                    : 'w-2 bg-[#F5EBDD]/35'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
