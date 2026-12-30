import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from '../animations/Reveal';
import TiltCard3D from '../animations/TiltCard3D';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { business } from '../../data/business';

export default function ContactCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section-padding relative overflow-hidden bg-[#280E17] text-[#FFFDF8]">
      {/* Animated diamond lattice & drifting warm amber glow */}
      <div aria-hidden="true" className="bg-ambient-lattice opacity-65" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#B9935A]/18 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.45, 0.78, 0.45] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#8A594B]/24 blur-3xl"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.7, 0.4] }
        }
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-container relative z-10">
        <Reveal className="mx-auto max-w-4xl">
          <TiltCard3D maxTilt={3.5}>
            <div className="luxury-card-border">
              <div className="relative overflow-hidden rounded-[calc(var(--radius-md)-2px)] bg-gradient-to-br from-[#35151F]/95 via-[#260D15]/95 to-[#1D0910]/95 px-7 py-12 text-center shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:px-14 sm:py-16">
                {/* Delicate top diamond divider */}
                <div className="mb-5 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4B584]" aria-hidden="true" />
                  <span className="eyebrow eyebrow-light">Begin Your Enquiry</span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4B584]" aria-hidden="true" />
                </div>

                <h2 className="font-display text-[length:var(--text-h2)] font-medium leading-[1.1] text-[#FFFDF8]">
                  Planning a{' '}
                  <span className="hero-gold-shimmer italic">Celebration?</span>
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/84">
                  Share your preferred category, flavour, design, and occasion
                  with {business.name}. Eggless and with-egg options are
                  available for all categories. {business.policies.deliveryNote}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Link to="/contact" className="btn-gold rounded-full px-7">
                    Send an Enquiry
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={business.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light rounded-full px-7"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp {business.phone}
                  </a>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
