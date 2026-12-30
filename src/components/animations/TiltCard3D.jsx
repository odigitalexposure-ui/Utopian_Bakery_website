import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Lightweight, GPU-friendly 3D perspective tilt wrapper with a subtle
 * champagne-gold light sheen. Automatically disables tilt for users with
 * prefers-reduced-motion enabled.
 */
export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.5 });
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(212, 181, 132, 0.22) 0%, transparent 60%)`;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((0.5 - py) * maxTilt * 2);
    rawY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: glareOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}
