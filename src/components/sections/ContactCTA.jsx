import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from '../animations/Reveal';
import { business } from '../../data/business';

export default function ContactCTA() {
  return (
    <section className="section-padding relative overflow-hidden bg-[#35151F] text-[#FFFDF8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#B9935A]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#8A594B]/18 blur-3xl"
      />

      <div className="section-container relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-light">Begin Your Enquiry</span>
          <div className="gold-rule mx-auto my-5" />
          <h2 className="font-display text-[length:var(--text-h2)] font-medium leading-[1.12] text-[#FFFDF8]">
            Planning a Celebration?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82">
            Share your preferred category, flavour, design, and occasion with{' '}
            {business.name}. Eggless and with-egg options are available for all
            categories. {business.policies.deliveryNote}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold">
              Send an Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp {business.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
