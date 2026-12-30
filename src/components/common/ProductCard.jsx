import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/business';

function DetailRow({ label, values }) {
  if (!values || values.length === 0) return null;
  return (
    <div className="border-t border-[#30231F]/10 pt-3">
      <dt className="font-sans-ui text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-[#93703D]">
        {label}
      </dt>
      <dd className="mt-1.5 flex flex-wrap gap-1.5">
        {values.map((item) => (
          <span
            key={item}
            className="rounded-sm bg-[#F5EBDD] px-2.5 py-1 text-[0.78rem] text-[#30231F]"
          >
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}

export default function ProductCard({ category, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const hasDetails =
    category.flavours.length > 0 ||
    category.variations.length > 0 ||
    category.designs.length > 0 ||
    category.toppings.length > 0 ||
    category.shapes.length > 0 ||
    category.occasions.length > 0 ||
    category.items.length > 0;

  const waHref = buildWhatsAppUrl(
    `Hello Utopian Bakery, I would like to enquire about ${category.name}.`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/25 bg-[#FFFDF8] shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]"
    >
      {/* Visual header (or refined typographic fallback if no verified image) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#35151F]">
        {category.image ? (
          <>
            <img
              src={category.image}
              alt={category.imageAlt || category.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#240D15]/60 via-transparent to-transparent"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <span className="font-sans-ui text-[0.65rem] tracking-[0.26em] uppercase text-[#D4B584]">
              Utopian Bakery
            </span>
            <p className="mt-2 font-display text-[1.6rem] text-[#F5EBDD]">
              {category.name}
            </p>
            <span className="mt-2 text-[0.75rem] text-[#F5EBDD]/70">
              Photos coming soon
            </span>
          </div>
        )}

        <span className="absolute left-3.5 top-3.5 rounded-sm border border-[#D4B584]/50 bg-[#240D15]/80 px-2.5 py-1 font-sans-ui text-[0.64rem] font-medium tracking-[0.14em] uppercase text-[#F5EBDD] backdrop-blur-xs">
          Eggless &amp; With-Egg
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.65rem] font-medium leading-tight text-[#35151F]">
          {category.name}
        </h3>

        <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[#5C4942]">
          {category.shortDescription}
        </p>

        {/* Preview highlights when collapsed */}
        {category.flavours.length > 0 && !expanded && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {category.flavours.slice(0, 4).map((flavour) => (
              <span
                key={flavour}
                className="rounded-sm border border-[#B9935A]/30 bg-[#FAF4EB] px-2 py-0.5 text-[0.74rem] text-[#35151F]"
              >
                {flavour}
              </span>
            ))}
            {category.flavours.length > 4 && (
              <span className="px-1.5 py-0.5 text-[0.74rem] text-[#8A594B]">
                +{category.flavours.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Expandable confirmed details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              {hasDetails && (
                <dl className="mt-4 space-y-3">
                  <DetailRow label="Items" values={category.items} />
                  <DetailRow label="Flavours" values={category.flavours} />
                  <DetailRow label="Variations" values={category.variations} />
                  <DetailRow label="Designs" values={category.designs} />
                  <DetailRow label="Shapes" values={category.shapes} />
                  <DetailRow label="Toppings" values={category.toppings} />
                  <DetailRow label="Occasions" values={category.occasions} />
                </dl>
              )}
              {category.notes && (
                <p className="mt-4 rounded-sm border-l-2 border-[#B9935A] bg-[#FAF4EB] px-3 py-2 text-[0.8rem] leading-relaxed text-[#5C4942]">
                  {category.notes}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="mt-auto pt-6">
          {(hasDetails || category.notes) && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mb-3 inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#B9935A]/35 bg-[#FAF4EB] px-3 py-2 font-sans-ui text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-[#35151F] transition-colors hover:bg-[#F5EBDD] cursor-pointer"
            >
              {expanded ? (
                <>
                  Hide Details <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  View Details <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/contact"
              state={{ category: category.name }}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#35151F] px-3 py-2.5 font-sans-ui text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-[#FFFDF8] transition-colors hover:bg-[#4A202D]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Enquire
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#35151F]/30 px-3 py-2.5 font-sans-ui text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-[#35151F] transition-colors hover:border-[#35151F] hover:bg-[#35151F] hover:text-[#FFFDF8]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
