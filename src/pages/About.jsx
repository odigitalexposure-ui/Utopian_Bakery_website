import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/animations/Reveal';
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
      {/* Page Header */}
      <PageHeroSlider>
        <span className="eyebrow eyebrow-light">About {business.name}</span>
        <div className="gold-rule mx-auto my-5" />
        <h1 className="font-display text-[length:var(--text-h1)] font-medium leading-[1.08] text-[#FFFDF8]">
          Baked with Care Since {business.establishedDate}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82">
          Founded by {business.owner} in {business.address.city},{' '}
          {business.address.state}.
        </p>
      </PageHeroSlider>

      {/* Our Beginning & Our Journey */}
      <section className="section-padding bg-[#FFFDF8]">
        <div className="section-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/30 p-2.5 shadow-[var(--shadow-soft)]">
                <img
                  src="/images/signature-creations.jpg"
                  alt="Utopian Bakery celebration cake and cheesecakes"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-[var(--radius-sm)] object-cover"
                />
              </div>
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

      {/* Our Approach to Quality */}
      <section className="section-padding bg-[#F5EBDD]">
        <div className="section-container">
          <Reveal className="mx-auto max-w-3xl text-center">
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
          </Reveal>
        </div>
      </section>

      {/* Customized Cakes & Bakery Collection */}
      <section className="section-padding bg-[#FFFDF8]">
        <div className="section-container">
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
