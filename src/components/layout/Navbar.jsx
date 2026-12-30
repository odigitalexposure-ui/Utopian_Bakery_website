import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import WhatsAppIcon from '../common/WhatsAppIcon';
import BrandLogo from '../common/BrandLogo';
import { business } from '../../data/business';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const useDarkGlass = isHome && !scrolled && !menuOpen;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-5">
      {/* Frosted blur veil masking the upper gap above the floating pill navbar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-20 transition-all duration-500 sm:h-24 ${
          useDarkGlass
            ? 'bg-gradient-to-b from-[#1B0910]/55 via-[#1B0910]/25 to-transparent'
            : 'bg-gradient-to-b from-[#FFFDF8]/85 via-[#FFFDF8]/45 to-transparent'
        }`}
        style={{
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          maskImage: 'linear-gradient(to bottom, black 48%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 48%, transparent 100%)',
        }}
      />

      <div className="mx-auto max-w-[1280px]">
        {/* Modern Floating Glass Pill Navbar */}
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto relative flex items-center justify-between gap-3 overflow-hidden rounded-full border px-4 py-2 backdrop-blur-2xl transition-all duration-500 sm:px-6 sm:py-2.5 ${
            useDarkGlass
              ? 'border-[#D4B584]/35 bg-[#1B0910]/60 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.55)]'
              : 'border-[#B9935A]/40 bg-[#FFFDF8]/92 shadow-[0_18px_48px_-16px_rgba(53,21,31,0.22)]'
          }`}
        >
          {/* Subtle gold hairline light sheen across navbar bottom */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4B584]/55 to-transparent"
          />
          {/* Left: Brand Mark */}
          <Link
            to="/"
            className="shrink-0 pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9935A] rounded-full"
            aria-label="Utopian Bakery Home"
          >
            <BrandLogo variant={useDarkGlass ? 'light' : 'dark'} size="sm" />
          </Link>

          {/* Center: Modern Pill Link Cluster with sliding active indicator */}
          <ul
            className={`hidden items-center gap-1 rounded-full border p-1 transition-colors duration-300 lg:flex ${
              useDarkGlass
                ? 'border-[#F5EBDD]/12 bg-[#FFFDF8]/6'
                : 'border-[#35151F]/8 bg-[#F5EBDD]/65'
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                      className={({ isActive }) =>
                    `relative block rounded-full px-4 py-1.5 font-sans-ui text-[0.74rem] font-medium tracking-[0.14em] uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B584] ${
                      useDarkGlass
                        ? isActive
                          ? 'text-[#1B0910]'
                          : 'text-[#F5EBDD]/88 hover:text-[#FFFDF8]'
                        : isActive
                        ? 'text-[#FFFDF8]'
                        : 'text-[#5C4942] hover:text-[#35151F]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className={`absolute inset-0 rounded-full ${
                            useDarkGlass
                              ? 'bg-gradient-to-r from-[#D4B584] to-[#E8CEA0]'
                              : 'bg-[#35151F]'
                          }`}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right: Sleek Rounded WhatsApp CTA */}
          <div className="hidden lg:flex">
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans-ui text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-all duration-300 ${
                useDarkGlass
                  ? 'border-[#D4B584]/65 bg-[#B9935A]/20 text-[#FFFDF8] hover:bg-[#D4B584] hover:text-[#1B0910]'
                  : 'border-[#35151F] bg-[#35151F] text-[#FFFDF8] hover:bg-[#4A202D]'
              }`}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Enquire</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer ${
              useDarkGlass
                ? 'border-[#D4B584]/40 bg-[#FFFDF8]/8 text-[#FFFDF8] hover:bg-[#FFFDF8]/15'
                : 'border-[#35151F]/20 bg-[#F5EBDD]/70 text-[#35151F] hover:bg-[#F5EBDD]'
            }`}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </nav>

        {/* Modern Floating Mobile Drawer Card */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto mt-3 overflow-hidden rounded-3xl border border-[#B9935A]/30 bg-[#FFFDF8]/96 p-5 shadow-[0_24px_60px_-20px_rgba(36,13,21,0.35)] backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[1.4rem] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#35151F] text-[#FFFDF8]'
                          : 'text-[#35151F] hover:bg-[#F5EBDD]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </NavLink>
                ))}
              </div>

              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-5 w-full rounded-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
