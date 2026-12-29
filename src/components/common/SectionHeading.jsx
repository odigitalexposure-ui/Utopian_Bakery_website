export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
      ? 'text-right items-end'
      : 'text-center items-center';

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${isDark ? 'eyebrow-light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <div
        className={`gold-rule my-4 ${
          align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''
        }`}
      />
      <h2
        className={`font-display text-[length:var(--text-h2)] font-medium leading-[1.12] ${
          isDark ? 'text-[#FFFDF8]' : 'text-[#35151F]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-[length:var(--text-body)] leading-relaxed ${
            isDark ? 'text-[#F5EBDD]/80' : 'text-[#5C4942]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
