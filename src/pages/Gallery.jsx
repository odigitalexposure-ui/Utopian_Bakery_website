import { useEffect, useMemo, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageHeroSlider from '../components/sections/PageHeroSlider';
import ContactCTA from '../components/sections/ContactCTA';
import { galleryItems, uniqueGalleryItems } from '../data/gallery';
import { productCategories } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PAGE_SIZE = 12;

export default function Gallery() {
  useDocumentTitle(
    'Gallery — Utopian Bakery | Kolkata',
    'Browse photography from Utopian Bakery in Kolkata.'
  );

  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const availableCategories = useMemo(
    () =>
      productCategories.filter((cat) =>
        galleryItems.some((item) => item.categoryId === cat.id)
      ),
    []
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return uniqueGalleryItems;
    return galleryItems.filter((item) => item.categoryId === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const hasMore = visibleCount < filteredItems.length;

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] || null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (id) => {
    setActiveCategory(id);
    setVisibleCount(PAGE_SIZE);
    setLightboxIndex(null);
  };

  return (
    <>
      {/* Unique Minimal Museum-Exhibition Triptych Header */}
      <PageHeroSlider
        variant="gallery"
        images={[
          {
            src: '/images/products/img52.jpeg',
            alt: 'Red and white alpana wedding cake by Utopian Bakery',
          },
          {
            src: '/images/products/img49.jpeg',
            alt: 'Royal multi-tier wedding cake by Utopian Bakery',
          },
          {
            src: '/images/products/img69.jpeg',
            alt: 'Black and white gold feathered celebration cake by Utopian Bakery',
          },
        ]}
      >
        <span className="eyebrow eyebrow-light">Visual Showcase</span>
        <div className="my-5 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#D4B584]/70" aria-hidden="true" />
          <span
            className="h-2 w-2 rotate-45 border border-[#D4B584]"
            aria-hidden="true"
          />
          <span className="h-px w-10 bg-[#D4B584]/70" aria-hidden="true" />
        </div>
        <h1 className="font-display text-[length:var(--text-h1)] font-medium tracking-[0.06em] leading-[1.08] text-[#FFFDF8]">
          Our Gallery
        </h1>
      </PageHeroSlider>

      {/* Pure Image Gallery Grid (Initially 12 images + Load More) */}
      <section className="section-padding bg-[#FAF4EB]">
        <div className="section-container">
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleFilterChange('all')}
              className={`rounded-sm border px-4 py-2 font-sans-ui text-[0.74rem] font-semibold tracking-[0.13em] uppercase transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'border-[#35151F] bg-[#35151F] text-[#FFFDF8]'
                  : 'border-[#B9935A]/35 bg-[#FFFDF8] text-[#35151F] hover:border-[#35151F]'
              }`}
            >
              All
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => handleFilterChange(cat.id)}
                className={`rounded-sm border px-4 py-2 font-sans-ui text-[0.74rem] font-medium tracking-[0.12em] uppercase transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'border-[#35151F] bg-[#35151F] text-[#FFFDF8]'
                    : 'border-[#B9935A]/35 bg-[#FFFDF8] text-[#35151F] hover:border-[#35151F]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  contentVisibility: 'auto',
                  containIntrinsicSize: '360px 240px',
                }}
                className="group overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/25 bg-[#35151F] shadow-[var(--shadow-soft)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9935A] cursor-pointer"
                  aria-label="View gallery image"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Load More Control */}
          {filteredItems.length > PAGE_SIZE && (
            <div className="mt-12 flex flex-col items-center gap-3 text-center">
              <p className="font-sans-ui text-[0.78rem] tracking-[0.14em] uppercase text-[#8A594B]">
                Showing {visibleItems.length} of {filteredItems.length}
              </p>
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="btn-primary"
                >
                  Load More
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Pure Image Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#240D15]/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B584]/40 bg-[#35151F] text-[#FFFDF8] transition-colors hover:border-[#D4B584] hover:bg-[#4A202D] cursor-pointer sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B584]/40 bg-[#35151F]/90 text-[#FFFDF8] transition-colors hover:border-[#D4B584] hover:bg-[#4A202D] cursor-pointer sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B584]/40 bg-[#35151F]/90 text-[#FFFDF8] transition-colors hover:border-[#D4B584] hover:bg-[#4A202D] cursor-pointer sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/35 bg-[#240D15]"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[85vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCTA />
    </>
  );
}
