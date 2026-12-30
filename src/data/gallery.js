import { productCategories } from './products';

/**
 * Verified client photos from src/assets/images/ mapped strictly to their
 * matching categories. Near-duplicate angles were omitted so the gallery
 * stays clean and curated.
 */
const customizedCakePhotos = [
  54, 23, 49, 52, 48, 59, 61, 69, 47, 51, 53, 80, 36, 29, 7, 8, 9, 10, 15, 24,
  27, 41, 60, 64, 68, 71, 79, 1, 2, 3, 4, 5, 6, 11, 12, 13, 14, 16, 18, 21, 26,
  31, 34, 38, 40, 43, 45, 46, 50, 55, 56, 57, 58, 62, 63, 65, 67, 70, 73, 74,
  75, 77,
];

const clientGalleryEntries = [
  // Customized Cakes (62 unique real client photos)
  ...customizedCakePhotos.map((n) => ({
    id: `gallery-custom-${n}`,
    src: `/images/products/img${n}.jpeg`,
    alt: 'Customized cake by Utopian Bakery',
    categoryId: 'customized-cakes',
  })),
  // Fresh Fruit Cakes
  {
    id: 'gallery-fresh-fruit-30',
    src: '/images/products/img30.jpeg',
    alt: 'Two-tier vanilla fresh fruit cake by Utopian Bakery',
    categoryId: 'fresh-fruit-cakes',
  },
  // Dry Fruit Cakes
  {
    id: 'gallery-dry-fruit-17',
    src: '/images/products/img17.jpeg',
    alt: 'Round nut-topped dry fruit cake by Utopian Bakery',
    categoryId: 'dry-fruit-cakes',
  },
  // Plum Cakes
  {
    id: 'gallery-plum-35',
    src: '/images/products/img35.jpeg',
    alt: 'Rich plum cakes assortment by Utopian Bakery',
    categoryId: 'plum-cakes',
  },
  // Other Cakes (Tea-time loaf cake)
  {
    id: 'gallery-other-28',
    src: '/images/products/img28.jpeg',
    alt: 'Rectangular tea-time loaf cake by Utopian Bakery',
    categoryId: 'other-cakes',
  },
];

// Keep existing Services fallback images for categories without matching client photos
const fallbackEntries = productCategories
  .filter(
    (category) =>
      Boolean(category.image) &&
      !clientGalleryEntries.some((entry) => entry.categoryId === category.id)
  )
  .map((category) => ({
    id: `gallery-fallback-${category.id}`,
    src: category.image,
    alt: category.imageAlt || category.name,
    categoryId: category.id,
  }));

export const galleryItems = [...clientGalleryEntries, ...fallbackEntries];

export const uniqueGalleryItems = galleryItems.filter(
  (item, idx, list) => list.findIndex((other) => other.src === item.src) === idx
);
