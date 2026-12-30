import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/animations/Reveal';
import TiltCard3D from '../components/animations/TiltCard3D';
import AtelierBgAnimation from '../components/animations/AtelierBgAnimation';
import ContactCTA from '../components/sections/ContactCTA';
import PageHeroSlider from '../components/sections/PageHeroSlider';
import { business } from '../data/business';
import { productCategories } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle(
    'About Utopian Bakery — Our Story | Kolkata',
    'Learn about Utopian Bakery, founded by Chandana Pal on 27 April 2023 in Kolkata, offering customized cakes and a wide selection of eggless and with-egg bakery favourites.'
  );

  return (
    <>
      {/* Page Header — Bespoke Editorial Atelier Design (3 photos cycling every 2s) */}
      <PageHeroSlider
        variant="about"
        watermark="2023"
        slideIntervalMs={2000}
        images={[
          {
            src: '/images/products/img48.jpeg',
            alt: 'Tiered white wedding celebration cake by Utopian Bakery',
          },
          {
            src: '/images/products/img51.jpeg',
            alt: 'White rose anniversary tiered cake by Utopian Bakery',
          },
          {
            src: '/images/products/img59.jpeg',
            alt: 'Three-tier pink floral celebration cake by Utopian Bakery',
          },
        ]}
      >
        <span className="eyebrow eyebrow-light">About {business.name}</span>
        <div className="gold-rule my-5" />
        <h1 className="font-display text-[length:var(--text-h1)] font-medium leading-[1.08] text-[#FFFDF8]">
          Baked with Care Since {business.establishedDate}
        </h1>
        <p className="mt-5 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82">
          Founded by {business.owner} in {business.address.city},{' '}
          {business.address.state}.
        </p>
      </PageHeroSlider>

      {/* Our Beginning & Our Journey (Animated Gold Rings & Sparkles + 3D Gold Border Frame) */}
      <section className="section-padding relative overflow-hidden bg-[#FFFDF8]">
        <AtelierBgAnimation />
        <div className="section-container relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <TiltCard3D maxTilt={5}>
                <div className="luxury-card-border">
                  <div className="overflow-hidden rounded-[calc(var(--radius-md)-1.5px)] bg-[#240D15] p-2.5 shadow-[var(--shadow-elevated)]">
                    <img
                      src="/images/signature-creations.jpg"
                      alt="Utopian Bakery celebration cake and cheesecakes"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full rounded-[var(--radius-sm)] object-cover"
                    />
                  </div>
                </div>
              </TiltCard3D>
            </Reveal>

            <Reveal delay={0.1} className="space-y-8 lg:col-span-6">
              <div>
                <h2 className="font-display text-[length:var(--text-h3)] font-medium text-[#35151F]">
                  Our Beginning
                </h2>
                <div className="gold-rule my-3" />
                <p className="text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                  {business.story.beginning}
                </p>
              </div>

              <div>
                <h2 className="font-display text-[length:var(--text-h3)] font-medium text-[#35151F]">
                  Our Journey
                </h2>
                <div className="gold-rule my-3" />
                <p className="text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                  {business.story.journey}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach to Quality (Candlelight Glow BG + Luxury Card) */}
      <section className="section-padding relative overflow-hidden bg-[#F5EBDD]">
        <div aria-hidden="true" className="bg-ambient-candle" />
        <div className="section-container relative z-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="luxury-card-border">
              <div className="rounded-[calc(var(--radius-md)-1.5px)] bg-[#FFFDF8]/90 px-8 py-12 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:px-14">
                <SectionHeading
                  eyebrow="Our Philosophy"
                  title="Our Approach to Quality"
                />
                <p className="mt-6 font-serif-accent text-[clamp(1.15rem,2vw,1.5rem)] italic leading-relaxed text-[#35151F]">
                  &ldquo;{business.story.quality}&rdquo;
                </p>
                <p className="mt-5 text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                  {business.policies.egglessNote}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Customized Cakes & Bakery Collection (Soft Shimmer BG) */}
      <section className="section-padding relative overflow-hidden bg-[#FFFDF8]">
        <div aria-hidden="true" className="bg-ambient-shimmer" />
        <div className="section-container relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Celebrations"
                title="Customized Cakes"
                description={business.story.milestone}
              />
              <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#5C4942]">
                Cake decorations are customized according to customer choice,
                including cream, semi-fondant, and full-fondant designs with
                chocolates, cherries and berries, photoprints, cutouts, and
                fondant toppers.
              </p>
              <div className="mt-7">
                <Link
                  to="/services?category=customized-cakes"
                  className="btn-outline-dark"
                >
                  Explore Customized Cakes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionHeading
                align="left"
                eyebrow="Everyday &amp; Occasion Bakes"
                title="Our Bakery Collection"
                description={business.story.popular}
              />
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.92rem] text-[#30231F] sm:grid-cols-3">
                {productCategories.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex items-center gap-2 border-b border-[#30231F]/10 pb-2"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9935A]"
                      aria-hidden="true"
                    />
                    {cat.name}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Link to="/services" className="btn-primary">
                  Browse Full Catalogue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
