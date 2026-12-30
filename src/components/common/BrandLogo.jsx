import { business } from '../../data/business';

export default function BrandLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const sizeClass =
    size === 'lg'
      ? 'text-[1.4rem] sm:text-[1.65rem]'
      : size === 'sm'
      ? 'text-[1.05rem]'
      : 'text-[1.2rem] sm:text-[1.35rem]';

  const imgSizeClass =
    size === 'lg'
      ? 'h-16 w-16 sm:h-20 sm:w-20'
      : size === 'sm'
      ? 'h-11 w-11 sm:h-12 sm:w-12'
      : 'h-12 w-12 sm:h-14 sm:w-14';

  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      {business.assets.logoPath && (
        <img
          src={business.assets.logoPath}
          alt={`${business.name} logo`}
          className={`${imgSizeClass} shrink-0 rounded-full bg-[#FFFDF8] object-cover ring-2 ${
            isLight
              ? 'ring-[#D4B584]/80 shadow-[0_6px_18px_rgba(0,0,0,0.4)]'
              : 'ring-[#B9935A]/70 shadow-[0_4px_14px_rgba(53,21,31,0.18)]'
          }`}
        />
      )}
      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${sizeClass} ${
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
    </span>
  );
}
