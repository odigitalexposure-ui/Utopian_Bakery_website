import { memo } from 'react';

/**
 * Curated edible 24k gold leaf flakes, diamond sparkles & fine shimmer dust.
 * Pure CSS GPU-composited motion — zero JS frame loop, pointer-events-none,
 * automatically hidden on prefers-reduced-motion and trimmed on mobile.
 */
const particles = [
  { id: 'p-flake-1', left: '4%', kind: 'flake', size: 9, dur: 14, delay: -2, sway: 22, opacity: 0.42, mobile: true },
  { id: 'p-spark-2', left: '11%', kind: 'spark', size: 10, dur: 17, delay: -9, sway: -16, opacity: 0.48, mobile: false },
  { id: 'p-dust-3', left: '18%', kind: 'dust', size: 4, dur: 12, delay: -5, sway: 14, opacity: 0.55, mobile: true },
  { id: 'p-flake-4', left: '26%', kind: 'flake', size: 8, dur: 16, delay: -11, sway: -24, opacity: 0.36, mobile: false },
  { id: 'p-spark-5', left: '34%', kind: 'spark', size: 9, dur: 15, delay: -3, sway: 18, opacity: 0.44, mobile: true },
  { id: 'p-dust-6', left: '42%', kind: 'dust', size: 5, dur: 13, delay: -7, sway: -12, opacity: 0.5, mobile: false },
  { id: 'p-flake-7', left: '50%', kind: 'flake', size: 10, dur: 18, delay: -14, sway: 26, opacity: 0.38, mobile: true },
  { id: 'p-dust-8', left: '57%', kind: 'dust', size: 4, dur: 11.5, delay: -1, sway: -18, opacity: 0.52, mobile: false },
  { id: 'p-spark-9', left: '64%', kind: 'spark', size: 11, dur: 16.5, delay: -8, sway: 20, opacity: 0.46, mobile: true },
  { id: 'p-flake-10', left: '72%', kind: 'flake', size: 8, dur: 15, delay: -12, sway: -20, opacity: 0.4, mobile: false },
  { id: 'p-dust-11', left: '79%', kind: 'dust', size: 4.5, dur: 12.5, delay: -4, sway: 15, opacity: 0.54, mobile: true },
  { id: 'p-flake-12', left: '85%', kind: 'flake', size: 9, dur: 17.5, delay: -10, sway: -22, opacity: 0.38, mobile: false },
  { id: 'p-spark-13', left: '91%', kind: 'spark', size: 10, dur: 14.5, delay: -6, sway: 16, opacity: 0.46, mobile: true },
  { id: 'p-dust-14', left: '96%', kind: 'dust', size: 4, dur: 13.5, delay: -15, sway: -14, opacity: 0.5, mobile: false },
  { id: 'p-flake-15', left: '30%', kind: 'flake', size: 7, dur: 19, delay: -6, sway: 24, opacity: 0.32, mobile: false },
  { id: 'p-dust-16', left: '69%', kind: 'dust', size: 5, dur: 16, delay: -13, sway: -16, opacity: 0.45, mobile: true },
];

function GoldLeafRain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {particles.map((p) => {
        const style = {
          left: p.left,
          width: p.size,
          height: p.size,
          animationDuration: `${p.dur}s`,
          animationDelay: `${p.delay}s`,
          '--flake-sway': `${p.sway}px`,
          '--flake-opacity': p.opacity,
        };

        const visibilityClass = p.mobile ? '' : 'hidden sm:block';

        if (p.kind === 'spark') {
          return (
            <svg
              key={p.id}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={style}
              className={`gold-leaf-flake text-[#D4B584] ${visibilityClass}`}
            >
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          );
        }

        if (p.kind === 'flake') {
          return (
            <span
              key={p.id}
              style={{
                ...style,
                borderRadius: '38% 62% 55% 45% / 48% 35% 65% 52%',
                background:
                  'linear-gradient(135deg, #F0D8AE 0%, #B9935A 65%, #93703D 100%)',
                boxShadow: '0 0 6px rgba(212, 181, 132, 0.45)',
              }}
              className={`gold-leaf-flake ${visibilityClass}`}
            />
          );
        }

        return (
          <span
            key={p.id}
            style={{
              ...style,
              borderRadius: '9999px',
              background: '#E8CEA0',
              boxShadow: '0 0 8px rgba(232, 206, 160, 0.7)',
            }}
            className={`gold-leaf-flake ${visibilityClass}`}
          />
        );
      })}
    </div>
  );
}

export default memo(GoldLeafRain);
