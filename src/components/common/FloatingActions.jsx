import { memo } from 'react';
import { Phone } from 'lucide-react';
import { business } from '../../data/business';
import WhatsAppIcon from './WhatsAppIcon';

function FloatingActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6"
    >
      {/* Floating Call Button */}
      <a
        href={business.telHref}
        aria-label={`Call ${business.name} at ${business.phone}`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#D4B584]/65 bg-[#35151F] text-[#FFFDF8] shadow-[0_10px_28px_-8px_rgba(36,13,21,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#4A202D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B584] sm:h-[52px] sm:w-[52px]"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-[#B9935A]/35 bg-[#240D15]/95 px-3 py-1.5 font-sans-ui text-[0.72rem] font-medium tracking-[0.08em] text-[#FFFDF8] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block translate-x-1">
          Call {business.phone}
        </span>
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* Floating WhatsApp Button (Official Logo Color #25D366) */}
      <a
        href={business.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${business.name} on WhatsApp`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-[54px] sm:w-[54px]"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-[#B9935A]/35 bg-[#240D15]/95 px-3 py-1.5 font-sans-ui text-[0.72rem] font-medium tracking-[0.08em] text-[#FFFDF8] opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block translate-x-1">
          WhatsApp Us
        </span>
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

export default memo(FloatingActions);
