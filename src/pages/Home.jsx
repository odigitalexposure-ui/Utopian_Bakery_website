import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Utensils } from 'lucide-react';
import CurtainIntro from '../components/animations/CurtainIntro';
import HeroVideo from '../components/sections/HeroVideo';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/animations/Reveal';
import ContactCTA from '../components/sections/ContactCTA';
import { business } from '../data/business';
import { featuredCategories, productCategories } from '../data/products';
import { uniqueGalleryItems } from '../data/gallery';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle(
    'Utopian Bakery — Artisan Customized Cakes & Bakery | Kolkata',
    'Discover customized cakes, cheesecakes, fresh fruit cakes, dry fruit cakes, plum cakes, muffins, brownies, cupcakes, donuts, and pastries from Utopian Bakery in Kolkata.'
  );

  const customCake = productCategories[0];

  return (
    <>
      {/* 1. Curtain Opening Brand Introduction */}
      <CurtainIntro />

      {/* 2. Cinematic Hero Video */}
      <HeroVideo />

      {/* 3. Brand Introduction */}
      <section className="section-padding bg-[#FFFDF8]">
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Welcome to Utopian Bakery"
                title="Crafted with Care in Kolkata"
                description={business.story.beginning}
              />
              <p className="mt-4 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                {business.story.milestone}
              </p>
              <div className="mt-8">
                <Link to="/about" className="btn-outline-dark">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/30 p-2.5 shadow-[var(--shadow-soft)]">
                <img
                  src="/images/signature-creations.jpg"
                  alt="Utopian Bakery signature cakes and cheesecakes"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-[var(--radius-sm)] object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Featured Bakery Creations (7 categories) */}
      <section className="section-padding bg-[#FAF4EB]">
        <div className="section-container">
          <Reveal>
            <SectionHeading
              eyebrow="Signature Selection"
              title="Featured Bakery Creations"
              description="Explore our confirmed bakery categories — each available in both eggless and with-egg options."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((category, idx) => (
              <Reveal key={category.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/25 bg-[#FFFDF8] shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#35151F]">
                    <img
                      src={category.image}
                      alt={category.imageAlt || category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[1.6rem] font-medium text-[#35151F]">
                      {category.name}
                    </h3>
                    <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[#5C4942]">
                      {category.shortDescription}
                    </p>
                    <div className="mt-auto pt-5">
                      <Link
                        to={`/services?category=${encodeURIComponent(category.id)}`}
                        className="inline-flex items-center gap-2 font-sans-ui text-[0.76rem] font-semibold tracking-[0.16em] uppercase text-[#35151F] transition-colors hover:text-[#B9935A]"
                      >
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link to="/services" className="btn-primary">
              View All 11 Categories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Customized Cake Experience */}
      <section className="section-padding bg-[#35151F] text-[#FFFDF8]">
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/35 p-2">
                <img
                  src="/images/hero-poster.jpg"
                  alt="Molten chocolate truffle cake customized finish"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[var(--radius-sm)] object-cover object-right"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeading
                align="left"
                theme="dark"
                eyebrow="Bespoke Celebrations"
                title="Customized Cake Experience"
                description="Cake decorations are fully customized according to your choice across birthdays, marriage anniversaries, weddings, baby showers, and other celebrations."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-[#D4B584]/30 pt-4">
                  <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#D4B584]">
                    Flavours
                  </h3>
                  <p className="mt-2 text-[0.94rem] text-[#F5EBDD]/85">
                    {customCake.flavours.join(' · ')}
                  </p>
                </div>
                <div className="border-t border-[#D4B584]/30 pt-4">
                  <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#D4B584]">
                    Variations
                  </h3>
                  <p className="mt-2 text-[0.94rem] text-[#F5EBDD]/85">
                    {customCake.variations.join(' · ')}
                  </p>
                </div>
                <div className="border-t border-[#D4B584]/30 pt-4">
                  <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#D4B584]">
                    Designs
                  </h3>
                  <p className="mt-2 text-[0.94rem] text-[#F5EBDD]/85">
                    {customCake.designs.join(' · ')}
                  </p>
                </div>
                <div className="border-t border-[#D4B584]/30 pt-4">
                  <h3 className="font-sans-ui text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#D4B584]">
                    Toppings
                  </h3>
                  <p className="mt-2 text-[0.94rem] text-[#F5EBDD]/85">
                    {customCake.toppings.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  to="/contact"
                  state={{ category: 'Customized Cakes' }}
                  className="btn-gold"
                >
                  Enquire About a Custom Cake
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. All Product Categories Preview */}
      <section className="section-padding bg-[#FFFDF8]">
        <div className="section-container">
          <Reveal>
            <SectionHeading
              eyebrow="Our Complete Collection"
              title="Eleven Bakery Categories"
              description="Browse by category or search directly for a specific treat in our catalogue."
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
            {productCategories.map((cat) => (
              <Link
                key={cat.id}
                to={`/services?category=${encodeURIComponent(cat.id)}`}
                className="rounded-sm border border-[#B9935A]/35 bg-[#FAF4EB] px-5 py-2.5 font-sans-ui text-[0.78rem] font-medium tracking-[0.12em] uppercase text-[#35151F] transition-all hover:-translate-y-0.5 hover:border-[#35151F] hover:bg-[#35151F] hover:text-[#FFFDF8]"
              >
                {cat.name}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 7. Eggless & With-Egg Availability + Delivery Notice */}
      <section className="border-y border-[#B9935A]/25 bg-[#F5EBDD] py-16">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-3">
            <Reveal className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B9935A]/50 bg-[#FFFDF8] text-[#35151F]">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] font-medium text-[#35151F]">
                Eggless &amp; With-Egg
              </h3>
              <p className="mt-2 max-w-xs text-[0.9rem] text-[#5C4942]">
                {business.policies.egglessNote}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B9935A]/50 bg-[#FFFDF8] text-[#35151F]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] font-medium text-[#35151F]">
                Seasonal Fresh Fruits
              </h3>
              <p className="mt-2 max-w-xs text-[0.9rem] text-[#5C4942]">
                {business.policies.seasonalNote}
              </p>
            </Reveal>

            <Reveal delay={0.16} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B9935A]/50 bg-[#FFFDF8] text-[#35151F]">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] font-medium text-[#35151F]">
                Delivery Notice
              </h3>
              <p className="mt-2 max-w-xs text-[0.9rem] text-[#5C4942]">
                {business.policies.deliveryNote} Please share your delivery area
                when submitting your enquiry.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Our Story Preview */}
      <section className="section-padding bg-[#FFFDF8]">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <SectionHeading
                eyebrow={`Since ${business.establishedDate}`}
                title="From a Gift Cake to Hundreds of Celebrations"
              />
              <p className="mt-6 text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                {business.story.journey} {business.story.popular}
              </p>
              <div className="mt-8">
                <Link to="/about" className="btn-outline-dark">
                  Discover Our Journey
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Gallery Preview */}
      <section className="section-padding bg-[#FAF4EB]">
        <div className="section-container">
          <Reveal>
            <SectionHeading
              eyebrow="Visual Showcase"
              title="From Our Bakery Table"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {uniqueGalleryItems.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <div className="group overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/25 bg-[#35151F] shadow-[var(--shadow-soft)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link to="/gallery" className="btn-primary">
              Explore Our Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 10. Contact CTA */}
      <ContactCTA />
    </>
  );
}
