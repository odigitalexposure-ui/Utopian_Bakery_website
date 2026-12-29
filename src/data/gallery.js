import { productCategories } from './products';

/**
 * Gallery images sourced directly from the Services catalogue (src/data/products.js).
 * Unique image entries are automatically exposed for the "All" view, while each
 * category filter displays its associated Services image when available.
 */
export const galleryItems = productCategories
  .filter((category) => Boolean(category.image))
  .map((category) => ({
    id: `gallery-${category.id}`,
    src: category.image,
    alt: category.imageAlt || category.name,
    categoryId: category.id,
  }));

export const uniqueGalleryItems = galleryItems.filter(
  (item, idx, list) => list.findIndex((other) => other.src === item.src) === idx
);
