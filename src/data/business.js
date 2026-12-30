/**
 * Single source of truth for all verified Utopian Bakery business details.
 * Do NOT invent operating hours, ratings, social links, or unverified claims.
 */
export const business = {
  name: 'Utopian Bakery',
  owner: 'Chandana Pal',
  establishedDate: '27 April 2023',
  establishedIso: '2023-04-27',
  tagline: 'A Little Sweetness, A Beautiful Celebration.',
  heroHeading: 'The Art of Beautiful Baking',
  heroEyebrow: 'ARTISAN BAKING | UTOPIAN BAKERY',
  heroDescription:
    'Discover customized cakes and a carefully prepared selection of bakery favourites from Utopian Bakery.',

  // Contact details
  phone: '9830259307',
  phoneFormatted: '+91 98302 59307',
  telHref: 'tel:+919830259307',
  whatsappNumber: '919830259307',
  whatsappUrl: 'https://wa.me/919830259307',
  email: 'chandanapal31@gmail.com',
  emailHref: 'mailto:chandanapal31@gmail.com',

  // Standardized Address
  address: {
    line1: 'Flat – 3/A, Shilpi,',
    line2: '74, S. N. Chatterjee Road,',
    cityStatePin: 'Kolkata, West Bengal – 700034.',
    city: 'Kolkata',
    state: 'West Bengal',
    postalCode: '700034',
    country: 'IN',
    // Landmark spelling confirmed by client
    landmark: 'Beside Shanti Kuthir Club',
  },

  // Key verified policies / conditions
  policies: {
    egglessNote: 'Eggless and with-egg options are available for all categories.',
    deliveryNote: 'Delivery is chargeable.',
    seasonalNote: 'Fresh fruit toppings are subject to seasonal availability.',
  },

  // Placeholder asset / integration config keys
  assets: {
    // Verified client logo copied from src/assets/images/logo.jpeg
    logoPath: '/images/logo.jpeg',
    heroVideoDesktop: '/videos/hero.mp4',
    heroVideoMobile: '/videos/hero-mobile.mp4',
    heroPoster: '/images/hero-poster.jpg',
    // Verified Google Maps embed URL supplied by client
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.9668385028112!2d88.32310230000002!3d22.5042497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027be2b164f397%3A0x91c918239343b371!2sUtopian%20Bakery!5e1!3m2!1sen!2sin!4v1798531737335!5m2!1sen!2sin',
    // Set to verified domain URL once confirmed
    canonicalUrl: '',
  },

  // Social media profiles (only verified URLs are rendered)
  social: {
    instagram:
      'https://www.instagram.com/chandana_homebaker?dmpr=ZDM1M2x2MTU0ajRr&utm_source=qr',
    google: '',
    facebook: 'https://www.facebook.com/share/1N4BVkefRi/?mibextid=wwXIfr',
  },

  // Faithful business story from the client brief
  story: {
    beginning:
      'Utopian Bakery began with a simple idea: offering a wide variety of bakery items made with care. The journey started when a birthday cake was baked as a gift for a friend. The friend appreciated the taste and quality and recommended the bakery to others, resulting in the first orders.',
    journey:
      'Encouraged by this response, the business explored new flavours and innovative cake designs and gradually expanded into muffins, fruit cakes, donuts, cheesecakes and more.',
    quality:
      'Quality at a reasonable price has always been a priority.',
    milestone:
      'Since its inception, Utopian Bakery has delivered hundreds of uniquely customized cakes for birthdays, anniversaries, weddings, baby showers and other celebrations.',
    popular:
      'Beyond cakes, brownies, pastries, and muffins have also been in great demand.',
  },

  // Developer credit (Footer)
  developer: {
    label: 'Design & Developed By Digital Exposure Online Services',
    url: 'https://www.teamdeoskolkata.in/',
  },
};

export function buildWhatsAppUrl(message) {
  const base = `https://wa.me/${business.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
