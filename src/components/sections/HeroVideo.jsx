import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react';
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

const SCENE_DURATION_MS = 10000;

const goldMotes = [
  { left: '58%', top: '24%', size: 3, delay: 0, dur: 9 },
  { left: '72%', top: '38%', size: 2.5, delay: 1.4, dur: 11 },
  { left: '84%', top: '28%', size: 2, delay: 2.8, dur: 10 },
  { left: '64%', top: '62%', size: 3, delay: 0.8, dur: 12 },
  { left: '78%', top: '70%', size: 2, delay: 3.5, dur: 9.5 },
  { left: '90%', top: '54%', size: 2.5, delay: 1.9, dur: 10.5 },
  { left: '52%', top: '44%', size: 2, delay: 4.1, dur: 13 },
];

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
  const [isPlaying, setIsPlaying] = useState(true);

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
    if (videoReady || !isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % fallbackScenes.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [videoReady, isPlaying, shouldReduceMotion]);

  const videoSrc = isMobile
    ? business.assets.heroVideoMobile
    : business.assets.heroVideoDesktop;

  const activeScene = fallbackScenes[sceneIndex];

  const handleTogglePlayback = () => {
    if (videoReady && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const scrollToNext = () => {
    const next = sectionRef.current?.nextElementSibling;
    if (next) {
      next.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const easeLuxury = [0.22, 1, 0.36, 1];

  return (
    <section
      ref={sectionRef}
      aria-label="Utopian Bakery Hero"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#1B0910]"
    >
      {/* Background Media Layer with Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgParallaxY }}
        className="absolute inset-0 -top-[6%] h-[112%] w-full"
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
              scale:
                shouldReduceMotion || !isPlaying
                  ? activeScene.initialScale
                  : activeScene.animateScale,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: easeLuxury },
              scale: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: 'linear' },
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

      {/* Atmospheric Luxury Lighting & Contrast Veils */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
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
      {!shouldReduceMotion && !isMobile && isPlaying && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {goldMotes.map((mote, i) => (
            <motion.span
              key={i}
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
        className="pointer-events-none absolute inset-6 hidden rounded-[2px] border border-[#D4B584]/12 md:block lg:inset-8"
      />

      {/* Foreground Luxury Hero Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: contentParallaxY }}
        className="section-container relative z-10 pb-24 pt-32 sm:pb-28 sm:pt-36"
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

          {/* Headline */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: easeLuxury }}
            className="mt-6 font-display text-[clamp(2.7rem,6.4vw,5.65rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#FFFDF8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
          >
            The Art of{' '}
            <span className="block italic text-[#F0D8AE] sm:inline">
              Beautiful Baking
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: easeLuxury }}
            className="mt-5 font-serif-accent text-[clamp(1.12rem,2vw,1.5rem)] italic leading-snug text-[#F5EBDD]/95"
          >
            {business.tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: easeLuxury }}
            className="mt-5 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82"
          >
            {business.heroDescription}
          </motion.p>

          {/* Dual Luxury CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeLuxury }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/services"
              className="btn-gold shadow-[0_14px_38px_-14px_rgba(185,147,90,0.65)]"
            >
              Explore Our Creations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light bg-[#240D15]/35 backdrop-blur-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </motion.div>

          {/* Refined Verified Highlights Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.78, ease: easeLuxury }}
            className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#D4B584]/25 pt-5 text-[0.76rem] font-medium tracking-[0.14em] uppercase text-[#F5EBDD]/78"
          >
            <span>Eggless &amp; With-Egg</span>
            <span className="h-1 w-1 rounded-full bg-[#B9935A]" aria-hidden="true" />
            <span>Est. {business.establishedDate}</span>
            <span className="h-1 w-1 rounded-full bg-[#B9935A]" aria-hidden="true" />
            <span>Kolkata</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Cinematic Controls Bar */}
      <div className="section-container absolute inset-x-0 bottom-7 z-20 flex items-end justify-between gap-4 sm:bottom-9">
        {/* Subtle Scroll Cue */}
        <button
          type="button"
          onClick={scrollToNext}
          aria-label="Scroll to explore Utopian Bakery"
          className="group inline-flex items-center gap-2.5 text-[#F5EBDD]/75 transition-colors hover:text-[#E5C896] cursor-pointer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B584]/40 bg-[#240D15]/45 backdrop-blur-sm transition-colors group-hover:border-[#D4B584]">
            <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </span>
          <span className="hidden font-sans-ui text-[0.68rem] font-medium tracking-[0.24em] uppercase sm:inline">
            Scroll to Discover
          </span>
        </button>

        {/* Playback & Scene Chapters */}
        <div className="flex items-center gap-3 sm:gap-5">
          {!videoReady && (
            <div
              role="tablist"
              aria-label="Hero showcase chapters"
              className="hidden items-center gap-4 md:flex"
            >
              {fallbackScenes.map((scene, idx) => {
                const active = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSceneIndex(idx)}
                    className={`group flex flex-col items-start gap-1.5 text-left transition-opacity cursor-pointer ${
                      active ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <span className="font-sans-ui text-[0.64rem] font-medium tracking-[0.2em] uppercase text-[#F5EBDD]">
                      0{idx + 1} &middot; {scene.label}
                    </span>
                    <span className="relative h-[1.5px] w-24 overflow-hidden bg-[#F5EBDD]/20">
                      {active && (
                        <motion.span
                          key={`${scene.id}-${isPlaying}`}
                          className="absolute inset-y-0 left-0 bg-[#D4B584]"
                          initial={{ width: shouldReduceMotion ? '100%' : '0%' }}
                          animate={{
                            width:
                              isPlaying && !shouldReduceMotion ? '100%' : '35%',
                          }}
                          transition={{
                            duration:
                              isPlaying && !shouldReduceMotion
                                ? SCENE_DURATION_MS / 1000
                                : 0.3,
                            ease: 'linear',
                          }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Subtle Play / Pause toggle */}
          <button
            type="button"
            onClick={handleTogglePlayback}
            aria-label={isPlaying ? 'Pause hero motion' : 'Play hero motion'}
            title={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B584]/45 bg-[#240D15]/55 text-[#F5EBDD] backdrop-blur-sm transition-colors hover:border-[#D4B584] hover:bg-[#35151F] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
