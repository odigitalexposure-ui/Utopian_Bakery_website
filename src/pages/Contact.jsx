import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone, Truck } from 'lucide-react';
import WhatsAppIcon from '../components/common/WhatsAppIcon';
import Reveal from '../components/animations/Reveal';
import PageHeroSlider from '../components/sections/PageHeroSlider';
import { buildWhatsAppUrl, business } from '../data/business';
import { categoryNames } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const occasionOptions = [
  'Birthday',
  'Marriage Anniversary',
  'Wedding',
  'Baby Shower',
  'Other Celebration',
  'Everyday Order / Not Applicable',
];

export default function Contact() {
  useDocumentTitle(
    'Contact & Enquiry — Utopian Bakery | Kolkata',
    'Enquire with Utopian Bakery in Kolkata for customized cakes and bakery items. Call, email, or send a pre-filled WhatsApp enquiry.'
  );

  const location = useLocation();
  const preselectedCategory = location.state?.category || '';

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    category: categoryNames.includes(preselectedCategory)
      ? preselectedCategory
      : categoryNames[0],
    occasion: occasionOptions[0],
    eggPreference: 'Eggless',
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (
      location.state?.category &&
      categoryNames.includes(location.state.category)
    ) {
      setForm((prev) => ({ ...prev, category: location.state.category }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanedMobile = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      next.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!form.message.trim()) {
      next.message = 'Please enter your enquiry message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello ${business.name}, I would like to submit an enquiry:`,
      '',
      `Name: ${form.fullName.trim()}`,
      `Mobile: ${form.mobile.replace(/\D/g, '')}`,
      `Product Category: ${form.category}`,
      `Occasion: ${form.occasion}`,
      `Preference: ${form.eggPreference}`,
    ];
    if (form.preferredDate) {
      lines.push(`Preferred Delivery / Pickup Date: ${form.preferredDate}`);
    }
    lines.push(`Message: ${form.message.trim()}`);
    lines.push('');
    lines.push('(Note: Understood that delivery is chargeable.)');

    const url = buildWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Page Header — Boutique Concierge Split Design */}
      <PageHeroSlider
        variant="contact"
        images={[
          {
            src: '/images/products/img54.jpeg',
            alt: 'Gold and red rose anniversary cake by Utopian Bakery',
          },
        ]}
      >
        <span className="eyebrow eyebrow-light">Get In Touch</span>
        <div className="gold-rule my-5" />
        <h1 className="font-display text-[length:var(--text-h1)] font-medium leading-[1.08] text-[#FFFDF8]">
          Contact &amp; Enquiry
        </h1>
        <p className="mt-5 max-w-xl text-[length:var(--text-body)] leading-relaxed text-[#F5EBDD]/82">
          Reach out directly by phone, email, or WhatsApp — or complete the
          enquiry form to open a structured message in WhatsApp.
        </p>
      </PageHeroSlider>

      {/* Two-Column Content */}
      <section className="section-padding bg-[#FAF4EB]">
        <div className="section-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Business Information Card + Map */}
            <Reveal className="space-y-8 lg:col-span-5">
              <div className="rounded-[var(--radius-md)] border border-[#B9935A]/30 bg-[#35151F] p-8 text-[#F5EBDD] shadow-[var(--shadow-elevated)]">
                <span className="eyebrow eyebrow-light">Business Details</span>
                <div className="gold-rule my-4" />
                <h2 className="font-display text-[2rem] font-medium text-[#FFFDF8]">
                  {business.name}
                </h2>
                <p className="mt-1 text-[0.9rem] text-[#D4B584]">
                  {business.owner}
                </p>

                <ul className="mt-7 space-y-5 text-[0.94rem]">
                  <li className="flex items-start gap-3.5">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4B584]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[0.7rem] tracking-[0.18em] uppercase text-[#D4B584]/80">
                        Mobile
                      </p>
                      <a
                        href={business.telHref}
                        className="mt-0.5 inline-block text-[#FFFDF8] transition-colors hover:text-[#D4B584]"
                      >
                        {business.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4B584]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[0.7rem] tracking-[0.18em] uppercase text-[#D4B584]/80">
                        Email
                      </p>
                      <a
                        href={business.emailHref}
                        className="mt-0.5 inline-block break-all text-[#FFFDF8] transition-colors hover:text-[#D4B584]"
                      >
                        {business.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4B584]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[0.7rem] tracking-[0.18em] uppercase text-[#D4B584]/80">
                        Address
                      </p>
                      <address className="mt-0.5 not-italic leading-relaxed text-[#F5EBDD]/90">
                        {business.address.line1}
                        <br />
                        {business.address.line2}
                        <br />
                        {business.address.cityStatePin}
                        <br />
                        <span className="text-[#D4B584]">
                          {business.address.landmark}
                        </span>
                      </address>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 flex items-center gap-2.5 rounded-sm border border-[#D4B584]/35 bg-[#240D15]/60 px-4 py-3 text-[0.84rem] text-[#F5EBDD]">
                  <Truck
                    className="h-4 w-4 shrink-0 text-[#D4B584]"
                    aria-hidden="true"
                  />
                  <span>{business.policies.deliveryNote}</span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={business.telHref} className="btn-outline-light flex-1">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Now
                  </a>
                  <a
                    href={business.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex-1"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Google Maps Embed (or clean config placeholder) */}
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-[#B9935A]/30 bg-[#FFFDF8] shadow-[var(--shadow-soft)]">
                {business.assets.googleMapsEmbedUrl ? (
                  <iframe
                    src={business.assets.googleMapsEmbedUrl}
                    title="Utopian Bakery Location Map"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-64 w-full border-0"
                  />
                ) : (
                  <div className="flex h-52 flex-col items-center justify-center px-6 text-center">
                    <MapPin
                      className="h-6 w-6 text-[#B9935A]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-[1.35rem] text-[#35151F]">
                      Map Location
                    </p>
                    <p className="mt-1 max-w-xs text-[0.84rem] text-[#5C4942]">
                      Google Maps embed URL is pending client confirmation. Use
                      the address above to visit or contact us directly.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>

            {/* Right Column: Customer Enquiry Form (opens WhatsApp) */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[var(--radius-md)] border border-[#B9935A]/30 bg-[#FFFDF8] p-7 shadow-[var(--shadow-soft)] sm:p-10"
              >
                <span className="eyebrow">WhatsApp Enquiry Form</span>
                <div className="gold-rule my-4" />
                <h2 className="font-display text-[2rem] font-medium text-[#35151F]">
                  Tell Us About Your Order
                </h2>
                <p className="mt-2 text-[0.9rem] text-[#5C4942]">
                  Submitting this form prepares a structured message and opens
                  WhatsApp directly so you can send your enquiry to{' '}
                  {business.name}.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                    >
                      Full Name <span className="text-[#8A594B]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] placeholder:text-[#8A594B]/65 focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[0.78rem] text-[#8B1E2D]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="mobile"
                      className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                    >
                      Mobile Number <span className="text-[#8A594B]">*</span>
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="mt-2 w-full rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] placeholder:text-[#8A594B]/65 focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                    />
                    {errors.mobile && (
                      <p className="mt-1.5 text-[0.78rem] text-[#8B1E2D]">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  {/* Product Category */}
                  <div>
                    <label
                      htmlFor="category"
                      className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                    >
                      Product Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                    >
                      {categoryNames.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label
                      htmlFor="occasion"
                      className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                    >
                      Occasion
                    </label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                    >
                      {occasionOptions.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Eggless / With Egg */}
                  <div>
                    <span className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]">
                      Preference
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {['Eggless', 'With Egg'].map((option) => (
                        <label
                          key={option}
                          className={`flex cursor-pointer items-center justify-center rounded-sm border px-3 py-2.5 text-[0.86rem] font-medium transition-colors ${
                            form.eggPreference === option
                              ? 'border-[#35151F] bg-[#35151F] text-[#FFFDF8]'
                              : 'border-[#B9935A]/40 bg-[#FAF4EB]/55 text-[#30231F] hover:border-[#35151F]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="eggPreference"
                            value={option}
                            checked={form.eggPreference === option}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                    >
                      Preferred Delivery / Pickup Date{' '}
                      <span className="font-normal normal-case tracking-normal text-[#8A594B]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                    />
                  </div>
                </div>

                {/* Enquiry Message */}
                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block font-sans-ui text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-[#35151F]"
                  >
                    Enquiry Message <span className="text-[#8A594B]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share preferred flavour, design idea, toppings, shape, or delivery area..."
                    className="mt-2 w-full resize-y rounded-sm border border-[#B9935A]/40 bg-[#FAF4EB]/55 px-4 py-3 text-[0.94rem] text-[#30231F] placeholder:text-[#8A594B]/65 focus:border-[#35151F] focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#B9935A]/30"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[0.78rem] text-[#8B1E2D]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <p className="mt-5 flex items-center gap-2 rounded-sm border-l-2 border-[#B9935A] bg-[#FAF4EB] px-4 py-2.5 text-[0.84rem] text-[#5C4942]">
                  <Truck className="h-4 w-4 shrink-0 text-[#93703D]" aria-hidden="true" />
                  {business.policies.deliveryNote} {business.policies.egglessNote}
                </p>

                <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
                  <WhatsAppIcon className="h-4 w-4" />
                  Continue Enquiry on WhatsApp
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
