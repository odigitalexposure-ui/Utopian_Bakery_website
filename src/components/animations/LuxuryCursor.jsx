import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const RING_SIZE_BY_MODE = {
  view: 64,
  pointer: 52,
  default: 36,
  hidden: 36,
};

const RING_CLASSES_BY_MODE = {
  view: 'border-[#F0D8AE] bg-[#240D15]/88 backdrop-blur-sm shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(240,216,174,0.45),inset_0_-2px_6px_rgba(0,0,0,0.5)]',
  pointer:
    'border-[#F0D8AE] bg-[#B9935A]/18 shadow-[0_6px_22px_rgba(185,147,90,0.45),inset_0_1px_6px_rgba(255,244,220,0.55)]',
  default:
    'border-[#D4B584]/85 bg-[#D4B584]/[0.06] shadow-[0_4px_18px_rgba(53,21,31,0.22),inset_0_1px_5px_rgba(255,244,220,0.45),inset_0_-1px_4px_rgba(147,112,61,0.3)]',
  hidden: 'border-transparent bg-transparent',
};

function detectCursorMode(target) {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'hidden';
  }
  if (
    target.closest('article, figure, [data-cursor="view"]') &&
    !target.closest('a, button')
  ) {
    return 'view';
  }
  if (target.closest('a, button, [role="button"], [role="tab"]')) {
    return 'pointer';
  }
  return 'default';
}

function getDotScale(mode, pressed) {
  if (pressed) return 0.6;
  if (mode === 'view') return 0;
  if (mode === 'pointer') return 0.75;
  return 1;
}

/**
 * 3D Champagne-Gold Halo Luxury Cursor (desktop fine-pointer only).
 * Uses GPU-accelerated MotionValues so mouse movement causes ZERO React re-renders.
 * Automatically disables on touch devices, text inputs, and prefers-reduced-motion.
 */
export default function LuxuryCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    setEnabled(true);
    document.body.classList.add('has-luxury-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      setMode(detectCursorMode(e.target));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('has-luxury-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [shouldReduceMotion, mouseX, mouseY]);

  if (!enabled) return null;

  const isVisible = visible && mode !== 'hidden';
  const isView = mode === 'view';
  const ringSize = RING_SIZE_BY_MODE[mode] || 36;
  const ringClasses = RING_CLASSES_BY_MODE[mode] || RING_CLASSES_BY_MODE.default;
  const ringScale = pressed ? 0.84 : 1;
  const dotScale = getDotScale(mode, pressed);

  return (
    <>
      {/* 3D Trailing Champagne-Gold Halo Ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          perspective: '400px',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: ringScale,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          width: { type: 'spring', stiffness: 360, damping: 26 },
          height: { type: 'spring', stiffness: 360, damping: 26 },
          scale: { duration: 0.14 },
          opacity: { duration: 0.2 },
        }}
      >
        <div
          className={`flex h-full w-full items-center justify-center rounded-full border transition-colors duration-200 ${ringClasses}`}
        >
          {isView && (
            <span className="font-sans-ui text-[0.6rem] font-semibold tracking-[0.22em] uppercase text-[#F5EBDD]">
              View
            </span>
          )}
        </div>
      </motion.div>

      {/* Precision 3D Metallic Gold Inner Sphere */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-2.5 w-2.5 rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle at 32% 30%, #FFF7E4 0%, #D4B584 48%, #8F6B36 100%)',
          boxShadow:
            '0 2px 8px rgba(53, 21, 31, 0.45), 0 0 10px rgba(212, 181, 132, 0.65)',
        }}
        animate={{
          scale: dotScale,
          opacity: isVisible && !isView ? 1 : 0,
        }}
        transition={{ duration: 0.16 }}
      />
    </>
  );
}
