import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { business } from '../../data/business';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B9935A]/30 bg-[#240D15] text-[#F5EBDD]">
      <div className="section-container py-16 sm:py-20">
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
            <p className="mt-4 font-sans-ui text-[0.78rem] tracking-[0.1em] uppercase text-[#D4B584]">
              {business.policies.deliveryNote}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.24em] uppercase text-[#D4B584]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[0.92rem] text-[#F5EBDD]/80 transition-colors hover:text-[#D4B584]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.24em] uppercase text-[#D4B584]">
              Contact Details
            </h3>
            <ul className="mt-5 space-y-4 text-[0.92rem] text-[#F5EBDD]/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#B9935A]" aria-hidden="true" />
                <a
                  href={business.telHref}
                  className="transition-colors hover:text-[#D4B584]"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#B9935A]" aria-hidden="true" />
                <a
                  href={business.emailHref}
                  className="break-all transition-colors hover:text-[#D4B584]"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#B9935A]" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {business.address.line1}
                  <br />
                  {business.address.line2}
                  <br />
                  {business.address.cityStatePin}
                  <br />
                  <span className="text-[#D4B584]/85">
                    {business.address.landmark}
                  </span>
                </address>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={business.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              {business.social.instagram && (
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Utopian Bakery on Instagram"
                  className="btn-outline-light"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar (no dead social links) */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#F5EBDD]/12 pt-8 text-center text-[0.8rem] text-[#F5EBDD]/65 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {business.name}. All rights reserved.
          </p>
          <p>
            Design &amp; Developed By{' '}
            <a
              href={business.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4B584] underline decoration-[#D4B584]/40 underline-offset-4 transition-colors hover:text-[#FFFDF8]"
            >
              Digital Exposure Online Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
