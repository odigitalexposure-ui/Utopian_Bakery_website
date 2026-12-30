import { motion, useReducedMotion } from 'framer-motion';

const sparkles = [
  { left: '8%', top: '18%', size: 10, dur: 5.5, delay: 0 },
  { left: '22%', top: '76%', size: 8, dur: 6.2, delay: 1.1 },
  { left: '46%', top: '14%', size: 9, dur: 5.8, delay: 0.6 },
  { left: '54%', top: '84%', size: 11, dur: 6.8, delay: 2.0 },
  { left: '88%', top: '16%', size: 10, dur: 6.0, delay: 0.9 },
  { left: '92%', top: '72%', size: 8, dur: 5.2, delay: 1.7 },
];

/**
 * Clearly visible, ultra-luxury animated patisserie background design for the
 * About sections: drifting champagne-gold geometric rings, soft botanical curves,
 * warm ambient light orbs, and gentle twinkling diamond sparkles.
 */
export default function AtelierBgAnimation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle diagonal warm champagne wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 18% 22%, rgba(212, 181, 132, 0.24) 0%, transparent 52%), radial-gradient(ellipse at 85% 78%, rgba(185, 147, 90, 0.22) 0%, transparent 50%)',
        }}
      />

      {/* Slowly rotating ornate gold ring — top left */}
      <motion.svg
        viewBox="0 0 260 260"
        className="absolute -left-20 -top-20 h-[280px] w-[280px] text-[#B9935A]/30 sm:h-[340px] sm:w-[340px]"
        fill="none"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="130"
          cy="130"
          r="118"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="130"
          cy="130"
          r="94"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <circle cx="130" cy="12" r="3" fill="currentColor" />
        <circle cx="130" cy="248" r="3" fill="currentColor" />
      </motion.svg>

      {/* Slowly counter-rotating ornate gold ring — bottom right */}
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute -bottom-24 -right-24 h-[320px] w-[320px] text-[#B9935A]/28 sm:h-[400px] sm:w-[400px]"
        fill="none"
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="150"
          cy="150"
          r="138"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 12"
        />
        <circle
          cx="150"
          cy="150"
          r="108"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="16 8"
        />
        <rect
          x="146"
          y="8"
          width="8"
          height="8"
          transform="rotate(45 150 12)"
          fill="currentColor"
        />
      </motion.svg>

      {/* Floating gentle golden diamond sparkles */}
      {sparkles.map((s, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute text-[#B9935A]"
          style={{
            left: s.left,
            top: s.top,
            width: s.size * 2,
            height: s.size * 2,
          }}
          fill="currentColor"
          animate={
            shouldReduceMotion
              ? { opacity: 0.35 }
              : {
                  opacity: [0.15, 0.72, 0.15],
                  y: [0, -14, 0],
                  scale: [0.85, 1.15, 0.85],
                }
          }
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </motion.svg>
      ))}
    </div>
  );
}
