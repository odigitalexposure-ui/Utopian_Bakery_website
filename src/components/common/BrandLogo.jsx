import { business } from '../../data/business';

export default function BrandLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const sizeClass =
    size === 'lg'
      ? 'text-[1.4rem] sm:text-[1.65rem]'
      : size === 'sm'
      ? 'text-[1.05rem]'
      : 'text-[1.2rem] sm:text-[1.35rem]';

  if (business.assets.logoPath) {
    return (
      <img
        src={business.assets.logoPath}
        alt={business.name}
        className="h-9 w-auto object-contain sm:h-11"
      />
    );
  }

  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span
        className={`font-display font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${sizeClass} ${
          isLight ? 'text-[#FFFDF8]' : 'text-[#35151F]'
        }`}
      >
        {business.name}
      </span>
      <span
        className={`mt-1 font-sans-ui text-[0.58rem] font-medium tracking-[0.34em] uppercase transition-colors duration-300 ${
          isLight ? 'text-[#D4B584]' : 'text-[#93703D]'
        }`}
      >
        Kolkata &middot; Est. 2023
      </span>
    </span>
  );
}
