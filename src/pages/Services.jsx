import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Truck, Utensils, X } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import Reveal from '../components/animations/Reveal';
import ContactCTA from '../components/sections/ContactCTA';
import PageHeroSlider from '../components/sections/PageHeroSlider';
import { business } from '../data/business';
import { productCategories } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Services() {
  useDocumentTitle(
    'Services & Bakery Catalogue — Utopian Bakery | Kolkata',
    'Browse all 11 bakery categories from Utopian Bakery: Customized Cakes, Cheesecakes, Fresh Fruit Cakes, Dry Fruit Cakes, Plum Cakes, Other Cakes, Muffins, Brownies, Cupcakes, Donuts, and Pastries.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(
    productCategories.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'all'
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && productCategories.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('all');
    }
  }, [searchParams]);

  const handleSelectCategory = (id) => {
    setActiveCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return productCategories.filter((cat) => {
      const matchesCat =
        activeCategory === 'all' || cat.id === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        cat.name,
        cat.shortDescription,
        cat.notes,
        ...cat.flavours,
        ...cat.variations,
        ...cat.designs,
        ...cat.toppings,
        ...cat.occasions,
        ...cat.shapes,
        ...cat.items,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <>
      {/* Page Header — Grand Centered Patisserie Menu Design */}
      <PageHeroSlider
        variant="services"
        images={[
          {
            src: '/images/products/img23.jpeg',
            alt: 'Two-tier chocolate truffle drip cake by Utopian Bakery',
          },
          {
            src: '/images/products/img30.jpeg',
            alt: 'Two-tier vanilla fresh fruit cake with seasonal berries',
          },
        ]}
      >
        <span className="eyebrow eyebrow-light">Our Bakery Catalogue</span>
        <div className="gold-rule mx-auto my-5" />
        <h1 className="font-display text-[length:var(--text-h1)] font-medium leading-[1.08] text-[#FFFDF8]">
          Explore Our Creations
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82">
          Browse all 11 bakery categories, explore confirmed flavours and
          customization options, or search for a specific item.
        </p>

        {/* Key notices */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[0.8rem]">
          <span className="inline-flex items-center gap-2 rounded-sm border border-[#D4B584]/45 bg-[#240D15]/60 px-4 py-2 text-[#F5EBDD]">
            <Utensils className="h-3.5 w-3.5 text-[#D4B584]" aria-hidden="true" />
            {business.policies.egglessNote}
          </span>
          <span className="inline-flex items-center gap-2 rounded-sm border border-[#D4B584]/45 bg-[#240D15]/60 px-4 py-2 text-[#F5EBDD]">
            <Truck className="h-3.5 w-3.5 text-[#D4B584]" aria-hidden="true" />
            {business.policies.deliveryNote}
          </span>
        </div>
      </PageHeroSlider>

      {/* Search & Category Filter Bar */}
      <section className="section-padding bg-[#FAF4EB]">
        <div className="section-container">
          <Reveal>
            <div className="mx-auto max-w-2xl">
              <label htmlFor="catalogue-search" className="sr-only">
                Search bakery categories, flavours, or toppings
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A594B]"
                  aria-hidden="true"
                />
                <input
                  id="catalogue-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by category, flavour, topping, or occasion (e.g., Biscoff, Truffle, Blueberry)..."
                  className="w-full rounded-sm border border-[#B9935A]/40 bg-[#FFFDF8] py-3.5 pl-11 pr-10 text-[0.94rem] text-[#30231F] placeholder:text-[#8A594B]/70 focus:border-[#35151F] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8A594B] hover:text-[#35151F] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category filter pills */}
            <div
              role="tablist"
              aria-label="Filter by product category"
              className="mt-8 flex flex-wrap justify-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => handleSelectCategory('all')}
                className={`rounded-sm border px-4 py-2 font-sans-ui text-[0.74rem] font-semibold tracking-[0.13em] uppercase transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'border-[#35151F] bg-[#35151F] text-[#FFFDF8]'
                    : 'border-[#B9935A]/35 bg-[#FFFDF8] text-[#35151F] hover:border-[#35151F]'
                }`}
              >
                All ({productCategories.length})
              </button>
              {productCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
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
          </Reveal>

          {/* Results count */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#B9935A]/25 pb-4 text-[0.84rem] text-[#5C4942]">
            <span>
              Showing <strong className="text-[#35151F]">{filteredCategories.length}</strong>{' '}
              {filteredCategories.length === 1 ? 'category' : 'categories'}
            </span>
            <span className="text-[#8A594B]">{business.policies.seasonalNote}</span>
          </div>

          {/* Product Grid */}
          {filteredCategories.length > 0 ? (
            <motion.div
              layout
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredCategories.map((category) => (
                  <ProductCard
                    key={category.id}
                    category={category}
                    defaultExpanded={activeCategory !== 'all'}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-12 rounded-[var(--radius-md)] border border-[#B9935A]/30 bg-[#FFFDF8] px-6 py-16 text-center">
              <p className="font-display text-[1.75rem] text-[#35151F]">
                No matching creations found
              </p>
              <p className="mt-2 text-[0.94rem] text-[#5C4942]">
                Try clearing your search or selecting a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleSelectCategory('all');
                }}
                className="btn-outline-dark mt-6"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
