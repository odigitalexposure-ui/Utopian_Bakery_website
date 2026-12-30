import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { business } from '../../data/business';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const footerMotes = [
  { left: '8%', bottom: '12%', size: 3, dur: 9, delay: 0 },
  { left: '19%', bottom: '28%', size: 2.5, dur: 11, delay: 1.5 },
  { left: '34%', bottom: '10%', size: 2, dur: 10, delay: 3.1 },
  { left: '49%', bottom: '22%', size: 3, dur: 12, delay: 0.7 },
  { left: '63%', bottom: '14%', size: 2.5, dur: 9.5, delay: 2.4 },
  { left: '78%', bottom: '26%', size: 2, dur: 10.5, delay: 1.2 },
  { left: '91%', bottom: '16%', size: 3, dur: 11.5, delay: 3.8 },
];

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#18070E] text-[#F5EBDD]">
      {/* Animated top champagne-gold hairline border */}
      <div
        aria-hidden="true"
        className="relative h-[2px] w-full overflow-hidden bg-[#B9935A]/25"
      >
        <motion.span
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F0D8AE] to-transparent"
          animate={
            shouldReduceMotion
              ? undefined
              : { x: ['-120%', '420%'] }
          }
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Animated Luxury Background Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 18% 15%, rgba(185, 147, 90, 0.2) 0%, rgba(53, 21, 31, 0.45) 38%, rgba(20, 7, 12, 0.98) 78%)',
        }}
      />
      <div aria-hidden="true" className="bg-ambient-lattice opacity-60" />

      {/* Breathing warm golden glow behind right/bottom */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-8 h-96 w-96 rounded-full bg-[#B9935A]/15 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.35, 0.65, 0.35] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Rising delicate gold dust motes */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {footerMotes.map((mote, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-[#E8CEA0]"
              style={{
                left: mote.left,
                bottom: mote.bottom,
                width: mote.size,
                height: mote.size,
                boxShadow: '0 0 12px rgba(232, 206, 160, 0.9)',
              }}
              animate={{
                y: [0, -70, -135],
                opacity: [0, 0.75, 0],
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

      {/* Subtle architectural brand watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(4.5rem,13vw,11rem)] font-medium tracking-[0.28em] text-[#D4B584]/[0.045] lg:block"
      >
        UTOPIAN
      </span>

      <div className="section-container relative z-10 pb-10 pt-14 sm:pt-18">
        {/* Top verified brand highlights strip */}
        <div className="mb-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-[#D4B584]/18 pb-10 text-center font-sans-ui text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[#E0C393]">
          <span>Est. {business.establishedDate}</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#B9935A] sm:inline-block" aria-hidden="true" />
          <span>Eggless &amp; With-Egg Available</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#B9935A] sm:inline-block" aria-hidden="true" />
          <span>{business.policies.deliveryNote}</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#B9935A] sm:inline-block" aria-hidden="true" />
          <span>{business.address.city}, {business.address.state}</span>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Utopian Bakery Home" className="inline-block">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="mt-5 max-w-md text-[0.94rem] leading-relaxed text-[#F5EBDD]/78">
              Owned by {business.owner}. Established on {business.establishedDate},
              offering customized cakes and handcrafted bakery favourites in Kolkata
              with eggless and with-egg options across all categories.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold rounded-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>

              {business.social.instagram && (
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Utopian Bakery on Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B584]/45 bg-[#240D15]/70 text-[#F5EBDD] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B584] hover:bg-[#B9935A] hover:text-[#18070E]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {business.social.facebook && (
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Utopian Bakery on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B584]/45 bg-[#240D15]/70 text-[#F5EBDD] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B584] hover:bg-[#B9935A] hover:text-[#18070E]"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.26em] uppercase text-[#E0C393]">
              Explore
            </h3>
            <div className="gold-rule my-4" />
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-[0.94rem] text-[#F5EBDD]/82 transition-colors hover:text-[#F0D8AE]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 text-[#D4B584]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.26em] uppercase text-[#E0C393]">
              Contact Details
            </h3>
            <div className="gold-rule my-4" />
            <ul className="space-y-4 text-[0.92rem] text-[#F5EBDD]/82">
              <li className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4B584]/35 bg-[#35151F]/65 text-[#D4B584]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pt-1.5">
                  <a
                    href={business.telHref}
                    className="transition-colors hover:text-[#F0D8AE]"
                  >
                    {business.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4B584]/35 bg-[#35151F]/65 text-[#D4B584]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pt-1.5">
                  <a
                    href={business.emailHref}
                    className="break-all transition-colors hover:text-[#F0D8AE]"
                  >
                    {business.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4B584]/35 bg-[#35151F]/65 text-[#D4B584]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <address className="pt-1 not-italic leading-relaxed">
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                  <br />
                  {business.address.cityStatePin}
                  <br />
                  <span className="text-[#E0C393]">
                    {business.address.landmark}
                  </span>
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar — centered so floating buttons never overlap text */}
        <div className="mt-14 flex flex-col items-center justify-center gap-2 border-t border-[#D4B584]/18 pt-8 text-center text-[0.8rem] text-[#F5EBDD]/68 sm:flex-row sm:gap-5">
          <p>
            &copy; {currentYear} {business.name}
          </p>
          <span className="hidden h-1 w-1 rounded-full bg-[#B9935A] sm:inline-block" aria-hidden="true" />
          <p>
            Design &amp; Developed By{' '}
            <a
              href={business.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E0C393] underline decoration-[#D4B584]/40 underline-offset-4 transition-colors hover:text-[#FFFDF8]"
            >
              Digital Exposure Online Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
