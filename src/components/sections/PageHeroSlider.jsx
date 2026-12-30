import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import TiltCard3D from '../animations/TiltCard3D';

/**
 * Four bespoke, crisp luxury page header layouts — ZERO stretched blurry
 * backgrounds and ZERO reuse of the Homepage Hero images.
 * Every photo is displayed at its natural sharp portrait/square aspect ratio
 * with subtle 3D perspective tilt depth:
 * - 'about':    Editorial left-aligned copy + arched 3D frame (supports 2s auto-slide) + Est. watermark
 * - 'services': Centered crown header flanked symmetrically by two 3D framed creations
 * - 'gallery':  Museum exhibition title + crisp 3-photo 3D gallery triptych strip
 * - 'contact':  Boutique concierge split layout + gold-bordered 3D showcase frame
 */
export default function PageHeroSlider({
  variant = 'about',
  images = [],
  slideIntervalMs = 0,
  watermark = '',
  children,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [aboutIdx, setAboutIdx] = useState(0);

  const shouldAutoSlide =
    variant === 'about' &&
    slideIntervalMs > 0 &&
    images.length > 1 &&
    !shouldReduceMotion;

  useEffect(() => {
    if (variant !== 'about' || images.length <= 1) return;
    images.forEach((img) => {
      const pre = new Image();
      pre.src = img.src;
    });
  }, [variant, images]);

  useEffect(() => {
    if (!shouldAutoSlide) return;
    const timer = window.setInterval(() => {
      setAboutIdx((prev) => (prev + 1) % images.length);
    }, slideIntervalMs);
    return () => window.clearInterval(timer);
  }, [shouldAutoSlide, slideIntervalMs, images.length]);

  const activeAboutImg = images[aboutIdx] || images[0];

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  const photoAnim = (delay = 0.12) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.95, y: 12 },
          animate: { opacity: 1, scale: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      className={`relative overflow-hidden bg-[#240D15] pb-16 pt-32 text-[#FFFDF8] sm:pb-20 sm:pt-36 ${className}`}
    >
      {/* Subtle architectural burgundy + champagne-gold ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 78% 28%, rgba(185, 147, 90, 0.18) 0%, rgba(53, 21, 31, 0.45) 45%, rgba(24, 8, 14, 0.98) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4B584]/45 to-transparent"
      />

      {/* ABOUT: Left Editorial Copy + 3D Arched Portrait Frame (2s Photo Slider) */}
      {variant === 'about' && (
        <div className="section-container relative z-10">
          {watermark && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-2 hidden select-none font-display text-[clamp(5rem,11vw,9.5rem)] font-medium leading-none tracking-[0.12em] text-[#D4B584]/[0.07] lg:block"
            >
              {watermark}
            </span>
          )}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              {...fadeUp}
              className="border-l-2 border-[#D4B584] pl-6 text-left sm:pl-9 lg:col-span-7"
            >
              {children}
            </motion.div>

            {activeAboutImg && (
              <motion.div
                {...photoAnim(0.14)}
                className="mx-auto w-full max-w-[300px] lg:col-span-5 lg:max-w-[330px] lg:justify-self-end"
              >
                <TiltCard3D maxTilt={7}>
                  <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-md)] border border-[#D4B584]/50 bg-[#35151F] p-2 shadow-[0_28px_68px_-20px_rgba(0,0,0,0.7)]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-sm)]">
                      {images.map((img, i) => {
                        const isActive = i === aboutIdx;
                        return (
                          <motion.img
                            key={img.src}
                            src={img.src}
                            alt={img.alt}
                            fetchPriority={i === 0 ? 'high' : 'auto'}
                            decoding="sync"
                            aria-hidden={!isActive}
                            initial={false}
                            animate={{
                              opacity: isActive ? 1 : 0,
                              scale: shouldReduceMotion
                                ? 1
                                : isActive
                                ? 1
                                : 1.06,
                            }}
                            transition={{
                              opacity: {
                                duration: 0.55,
                                ease: [0.22, 1, 0.36, 1],
                              },
                              scale: {
                                duration: 0.75,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }}
                            className="absolute inset-0 h-full w-full object-cover object-center"
                          />
                        );
                      })}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* SERVICES: Centered Crown Title Flanked by 2 Crisp 3D Creations */}
      {variant === 'services' && (
        <div className="section-container relative z-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {images[0] && (
              <motion.div
                {...photoAnim(0.1)}
                className="hidden lg:col-span-3 lg:block"
              >
                <TiltCard3D maxTilt={6}>
                  <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#D4B584]/40 bg-[#35151F] p-2 shadow-[0_22px_54px_-20px_rgba(0,0,0,0.65)]">
                    <img
                      src={images[0].src}
                      alt={images[0].alt}
                      fetchPriority="high"
                      className="aspect-[4/5] w-full rounded-[var(--radius-sm)] object-cover"
                    />
                  </div>
                </TiltCard3D>
              </motion.div>
            )}

            <motion.div
              {...fadeUp}
              className="mx-auto max-w-2xl text-center lg:col-span-6"
            >
              {children}
            </motion.div>

            {images[1] && (
              <motion.div
                {...photoAnim(0.18)}
                className="hidden lg:col-span-3 lg:block"
              >
                <TiltCard3D maxTilt={6}>
                  <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#D4B584]/40 bg-[#35151F] p-2 shadow-[0_22px_54px_-20px_rgba(0,0,0,0.65)]">
                    <img
                      src={images[1].src}
                      alt={images[1].alt}
                      fetchPriority="high"
                      className="aspect-[4/5] w-full rounded-[var(--radius-sm)] object-cover"
                    />
                  </div>
                </TiltCard3D>
              </motion.div>
            )}
          </div>

          {images.length >= 2 && (
            <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3 lg:hidden">
              {images.slice(0, 2).map((img) => (
                <div
                  key={img.src}
                  className="overflow-hidden rounded-[var(--radius-sm)] border border-[#D4B584]/35 p-1"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[4/5] w-full rounded-[2px] object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* GALLERY: Minimal Museum Exhibition Title + Crisp 3-Photo 3D Triptych */}
      {variant === 'gallery' && (
        <div className="section-container relative z-10 text-center">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl">
            {children}
          </motion.div>

          {images.length > 0 && (
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 sm:gap-5">
              {images.slice(0, 3).map((img, i) => (
                <motion.div
                  key={img.src}
                  {...photoAnim(0.08 + i * 0.08)}
                  className={i === 1 ? 'sm:-translate-y-2' : ''}
                >
                  <TiltCard3D maxTilt={6}>
                    <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[#D4B584]/40 bg-[#35151F] p-1.5 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.68)]">
                      <img
                        src={img.src}
                        alt={img.alt}
                        fetchPriority={i === 1 ? 'high' : 'auto'}
                        className="aspect-[4/5] w-full rounded-[2px] object-cover"
                      />
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CONTACT: Boutique Concierge Split Layout + Gold-Framed 3D Cake */}
      {variant === 'contact' && (
        <div className="section-container relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              {...fadeUp}
              className="rounded-2xl border border-[#D4B584]/30 bg-[#1B0910]/55 px-7 py-9 text-left backdrop-blur-sm sm:px-10 sm:py-11 lg:col-span-7"
            >
              {children}
            </motion.div>

            {images[0] && (
              <motion.div
                {...photoAnim(0.14)}
                className="mx-auto w-full max-w-[300px] lg:col-span-5 lg:max-w-[320px] lg:justify-self-end"
              >
                <TiltCard3D maxTilt={7}>
                  <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[#D4B584]/50 bg-[#35151F] p-2.5 shadow-[0_28px_68px_-22px_rgba(0,0,0,0.7)]">
                    <img
                      src={images[0].src}
                      alt={images[0].alt}
                      fetchPriority="high"
                      className="aspect-[4/5] w-full rounded-[var(--radius-sm)] object-cover"
                    />
                  </div>
                </TiltCard3D>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
