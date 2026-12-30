import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { Link } from 'react-router-dom';
import { business } from '../../data/business';

const fallbackScenes = [
  {
    id: 'truffle',
    label: 'Molten Truffle',
    src: '/images/hero-poster.jpg',
    alt: 'Dark chocolate truffle cake with glossy molten ganache pour and gold leaf flecks',
    initialScale: 1.02,
    animateScale: 1.1,
    origin: '72% 45%',
  },
  {
    id: 'creations',
    label: 'Signature Creations',
    src: '/images/signature-creations.jpg',
    alt: 'Ivory semi-fondant wedding cake with sugar florals alongside Basque and Biscoff cheesecakes',
    initialScale: 1.09,
    animateScale: 1.02,
    origin: '68% 50%',
  },
  {
    id: 'finale',
    label: 'Artisan Table',
    src: '/images/artisan-finale.jpg',
    alt: 'Dark chocolate celebration cake surrounded by brownies, blueberry muffins, and glazed donuts',
    initialScale: 1.03,
    animateScale: 1.11,
    origin: '65% 48%',
  },
];

const SCENE_DURATION_MS = 2000;

const goldMotes = [
  { id: 'mote-1', left: '58%', top: '24%', size: 3, delay: 0, dur: 9 },
  { id: 'mote-2', left: '72%', top: '38%', size: 2.5, delay: 1.4, dur: 11 },
  { id: 'mote-3', left: '84%', top: '28%', size: 2, delay: 2.8, dur: 10 },
  { id: 'mote-4', left: '64%', top: '62%', size: 3, delay: 0.8, dur: 12 },
  { id: 'mote-5', left: '78%', top: '70%', size: 2, delay: 3.5, dur: 9.5 },
  { id: 'mote-6', left: '90%', top: '54%', size: 2.5, delay: 1.9, dur: 10.5 },
  { id: 'mote-7', left: '52%', top: '44%', size: 2, delay: 4.1, dur: 13 },
];

function getSlideScale(shouldReduceMotion, isActive) {
  if (shouldReduceMotion || isActive) return 1;
  return 1.05;
}

function MobileHeroCard({ sceneIndex, shouldReduceMotion, easeLuxury }) {
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.32, ease: easeLuxury }}
      className="mt-5 md:hidden"
    >
      <div className="luxury-card-border">
        <div className="overflow-hidden rounded-[calc(var(--radius-md)-2px)] bg-[#240D15] p-1.5 shadow-[0_22px_52px_-18px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sm)]">
            {fallbackScenes.map((scene, i) => {
              const isActive = i === sceneIndex;
              return (
                <motion.img
                  key={scene.id}
                  src={scene.src}
                  alt={scene.alt}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="sync"
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: getSlideScale(shouldReduceMotion, isActive),
                  }}
                  transition={{
                    opacity: { duration: 0.55, ease: easeLuxury },
                    scale: { duration: 0.75, ease: easeLuxury },
                  }}
                  className="absolute inset-0 h-full w-full object-cover object-right"
                />
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroVideo() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [sceneIndex, setSceneIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Auto-advance 3-act ambient reel only while real <video> isn't active
  useEffect(() => {
    if (videoReady || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % fallbackScenes.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [videoReady, shouldReduceMotion]);

  const videoSrc = isMobile
    ? business.assets.heroVideoMobile
    : business.assets.heroVideoDesktop;

  const activeScene = fallbackScenes[sceneIndex];

  const easeLuxury = [0.22, 1, 0.36, 1];

  return (
    <section
      ref={sectionRef}
      aria-label="Utopian Bakery Hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#1B0910] lg:h-[100svh] lg:min-h-[600px]"
    >
      {/* Background Media Layer with Parallax (full-bleed on desktop; subtle velvet backdrop behind card on mobile) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgParallaxY }}
        className="absolute inset-0 -top-[6%] hidden h-[112%] w-full md:block"
      >
        {/* Ambient 3-Act Luxury Keyframe Fallback (shown until real hero.mp4 is supplied) */}
        <AnimatePresence mode="sync">
          <motion.img
            key={activeScene.id}
            src={activeScene.src}
            alt={activeScene.alt}
            fetchPriority={sceneIndex === 0 ? 'high' : 'auto'}
            initial={{
              opacity: sceneIndex === 0 ? 1 : 0,
              scale: shouldReduceMotion ? 1 : activeScene.initialScale,
            }}
            animate={{
              opacity: videoReady ? 0 : 1,
              scale: shouldReduceMotion
                ? activeScene.initialScale
                : activeScene.animateScale,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.55, ease: easeLuxury },
              scale: { duration: SCENE_DURATION_MS / 1000 + 0.6, ease: 'linear' },
            }}
            style={{ transformOrigin: activeScene.origin }}
            className="absolute inset-0 h-full w-full object-cover object-right md:object-center"
          />
        </AnimatePresence>

        {/* Native HTML5 <video> layer — automatically takes priority once public/videos/hero.mp4 exists */}
        {!videoFailed && (
          <video
            ref={videoRef}
            key={videoSrc}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={business.assets.heroPoster}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={videoSrc} type="video/mp4" />
            {isMobile && (
              <source src={business.assets.heroVideoDesktop} type="video/mp4" />
            )}
          </video>
        )}
      </motion.div>

      {/* Mobile-only rich velvet ambient glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'radial-gradient(ellipse at 50% 38%, rgba(185, 147, 90, 0.22) 0%, rgba(53, 21, 31, 0.85) 45%, #1B0910 100%)',
        }}
      />

      {/* Atmospheric Luxury Lighting & Contrast Veils (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(96deg, rgba(24, 8, 14, 0.94) 0%, rgba(42, 15, 24, 0.80) 38%, rgba(36, 13, 21, 0.34) 68%, rgba(18, 7, 11, 0.28) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 76% 42%, rgba(212, 181, 132, 0.16) 0%, rgba(185, 147, 90, 0.05) 36%, transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1B0910]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1B0910]/90 via-[#1B0910]/35 to-transparent"
      />

      {/* Delicate Floating Gold Dust Motes (GPU transform/opacity only) */}
      {!shouldReduceMotion && !isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {goldMotes.map((mote, i) => (
            <motion.span
              key={mote.id}
              className="absolute rounded-full bg-[#E5C896]"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                boxShadow: '0 0 10px rgba(212, 181, 132, 0.85)',
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: [0, 0.55, 0.25, 0],
                y: [12, -26, -54, -78],
                x: [0, i % 2 === 0 ? 10 : -10, 0],
              }}
              transition={{
                duration: mote.dur,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Subtle Editorial Hairline Frame (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 bottom-3 top-24 hidden rounded-[2px] border border-[#D4B584]/12 md:block lg:inset-x-8 lg:top-[6.25rem]"
      />

      {/* Foreground Luxury Hero Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentParallaxY }}
        className="section-container relative z-10 pb-16 pt-28 sm:pb-20 sm:pt-32"
      >
        <div className="max-w-[41rem]">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeLuxury }}
            className="inline-flex items-center gap-3.5"
          >
            <motion.span
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easeLuxury }}
              className="h-px w-10 origin-left bg-gradient-to-r from-[#B9935A] to-[#E5C896]"
            />
            <span className="font-sans-ui text-[0.7rem] font-semibold tracking-[0.3em] uppercase text-[#E0C393]">
              {business.heroEyebrow}
            </span>
          </motion.div>

          {/* Headline — Masked Editorial Word-by-Word Reveal + Gold Shimmer */}
          <h1 className="mt-4 font-display text-[clamp(2.55rem,5.4vw,5.1rem)] font-medium leading-[1.05] tracking-[-0.015em] text-[#FFFDF8] drop-shadow-[0_8px_32px_rgba(0,0,0,0.48)]">
            <span className="inline-flex flex-wrap gap-x-[0.26em]">
              {['The', 'Art', 'of'].map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    className="inline-block"
                    initial={shouldReduceMotion ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.18 + i * 0.1,
                      ease: easeLuxury,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {['Beautiful', 'Baking'].map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    className="hero-gold-shimmer inline-block italic"
                    initial={shouldReduceMotion ? false : { y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.88,
                      delay: 0.48 + i * 0.12,
                      ease: easeLuxury,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          {/* Mobile-only Luxury Card-Based Hero Showcase */}
          <MobileHeroCard
            sceneIndex={sceneIndex}
            shouldReduceMotion={shouldReduceMotion}
            easeLuxury={easeLuxury}
          />

          {/* Subheading */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: easeLuxury }}
            className="mt-5 font-serif-accent text-[clamp(1.05rem,1.7vw,1.35rem)] italic leading-snug text-[#F5EBDD]/95 md:mt-3"
          >
            {business.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: easeLuxury }}
            className="mt-3 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82"
          >
            {business.heroDescription}
          </motion.p>

          {/* Dual Luxury CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeLuxury }}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <Link
              to="/services"
              className="btn-gold w-full shadow-[0_14px_38px_-14px_rgba(185,147,90,0.65)] sm:w-auto"
            >
              Explore Our Creations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light w-full bg-[#240D15]/35 backdrop-blur-sm sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </motion.div>

          {/* Refined Verified Highlights Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.78, ease: easeLuxury }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#D4B584]/25 pt-3.5 text-[0.72rem] font-medium tracking-[0.14em] uppercase text-[#F5EBDD]/78"
          >
            <span>Eggless &amp; With-Egg</span>
            <span className="h-1 w-1 rounded-full bg-[#B9935A]" aria-hidden="true" />
            <span>Est. {business.establishedDate}</span>
            <span className="h-1 w-1 rounded-full bg-[#B9935A]" aria-hidden="true" />
            <span>Kolkata</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
