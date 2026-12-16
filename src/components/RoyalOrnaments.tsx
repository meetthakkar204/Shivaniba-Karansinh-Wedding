import React from 'react';

/** Traditional Kathiyawadi mango-leaf, marigold & temple-bell Toran banner at the top of the page. */
export const ToranHeader: React.FC = () => {
  const swags = Array.from({ length: 12 }, (_, idx) => idx);

  return (
    <div
      className="relative w-full overflow-hidden select-none pointer-events-none z-20"
      aria-hidden="true"
    >
      {/* Top royal maroon & gold border band */}
      <div className="h-2.5 w-full bg-gradient-to-r from-[#571212] via-[#7A1C1C] to-[#571212] border-b border-[#C59B27]" />

      {/* Repeated SVG Toran garland */}
      <svg
        viewBox="0 0 1200 78"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-15 md:h-[70px] drop-shadow-[0_4px_8px_rgba(87,18,18,0.2)]"
      >
        <defs>
          <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#467A3C" />
            <stop offset="100%" stopColor="#21421B" />
          </linearGradient>
          <radialGradient id="marigold" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="55%" stopColor="#EA8C1E" />
            <stop offset="100%" stopColor="#BF520A" />
          </radialGradient>
        </defs>

        {/* Connecting antique gold cord */}
        <path
          d={swags
            .map((i) => {
              const x0 = i * 100;
              const xMid = x0 + 50;
              const x1 = x0 + 100;
              return `${i === 0 ? 'M' : 'L'} ${x0} 4 Q ${xMid} 30 ${x1} 4`;
            })
            .join(' ')}
          fill="none"
          stroke="#C59B27"
          strokeWidth="2.8"
        />

        {swags.map((i) => {
          const x = i * 100;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              {/* Asopalav mango leaves */}
              <path
                d="M17 8 C11 25, 14 40, 21 47 C27 38, 27 23, 21 8 Z"
                fill="url(#goldLeaf)"
                stroke="#C59B27"
                strokeWidth="0.9"
              />
              <path
                d="M34 14 C29 28, 31 40, 37 45 C42 38, 42 25, 37 14 Z"
                fill="url(#goldLeaf)"
                stroke="#C59B27"
                strokeWidth="0.8"
              />
              <path
                d="M66 14 C59 25, 59 38, 64 45 C70 40, 72 28, 66 14 Z"
                fill="url(#goldLeaf)"
                stroke="#C59B27"
                strokeWidth="0.8"
              />
              <path
                d="M83 8 C75 23, 75 38, 81 47 C88 40, 91 25, 83 8 Z"
                fill="url(#goldLeaf)"
                stroke="#C59B27"
                strokeWidth="0.9"
              />

              {/* Swaying crimson & gold tassel */}
              <g className="toran-tassel" style={{ animationDelay: `${(i % 4) * 0.45}s` }}>
                <path
                  d="M50 18 L42.5 47 Q50 52 57.5 47 Z"
                  fill="#7A1C1C"
                  stroke="#C59B27"
                  strokeWidth="1.1"
                />
                <circle cx="50" cy="53" r="4.2" fill="#E6CB78" stroke="#7A1C1C" strokeWidth="0.9" />
                <circle cx="50" cy="60" r="2.2" fill="#C59B27" />
              </g>

              {/* Marigold blossoms */}
              <circle cx="0" cy="10" r="8.5" fill="url(#marigold)" stroke="#7A1C1C" strokeWidth="0.9" />
              <circle cx="0" cy="10" r="3" fill="#7A1C1C" />
              <circle cx="50" cy="19" r="10" fill="url(#marigold)" stroke="#7A1C1C" strokeWidth="1" />
              <circle cx="50" cy="19" r="3.4" fill="#FFF3D1" />
              {i === swags.length - 1 && (
                <>
                  <circle cx="100" cy="10" r="8.5" fill="url(#marigold)" stroke="#7A1C1C" strokeWidth="0.9" />
                  <circle cx="100" cy="10" r="3" fill="#7A1C1C" />
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Subtle rotating Mandala SVG watermark for royal depth. */
export const MandalaWatermark: React.FC<{ className?: string }> = ({ className = '' }) => {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      className={`pointer-events-none select-none animate-mandala-slow ${className}`}
      aria-hidden="true"
    >
      <g transform="translate(200,200)" fill="none" stroke="#C59B27">
        <circle r="186" strokeWidth="1" strokeDasharray="4 6" opacity="0.55" />
        <circle r="168" strokeWidth="1.2" opacity="0.45" />
        <circle r="132" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
        <circle r="86" strokeWidth="1.2" opacity="0.45" />
        <circle r="38" strokeWidth="1" opacity="0.55" />
        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d="M0 -88 Q16 -125 0 -164 Q-16 -125 0 -88 Z"
              strokeWidth="1"
              opacity="0.4"
            />
            <circle cx="0" cy="-176" r="3" fill="#C59B27" opacity="0.45" />
          </g>
        ))}
        {innerPetals.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d="M0 -38 Q18 -62 0 -84 Q-18 -62 0 -38 Z"
              strokeWidth="1.1"
              opacity="0.5"
            />
          </g>
        ))}
      </g>
    </svg>
  );
};

interface PetalConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

const PETALS: PetalConfig[] = [
  { left: '5%', size: 17, duration: '15s', delay: '0s', color: '#E89B2D' },
  { left: '14%', size: 14, duration: '19s', delay: '2.5s', color: '#B53838' },
  { left: '25%', size: 16, duration: '17s', delay: '5.5s', color: '#F2B23D' },
  { left: '38%', size: 13, duration: '21s', delay: '1.2s', color: '#C94242' },
  { left: '52%', size: 16, duration: '16s', delay: '4s', color: '#E89B2D' },
  { left: '66%', size: 14, duration: '20s', delay: '2s', color: '#B53838' },
  { left: '78%', size: 17, duration: '18s', delay: '6.5s', color: '#F2B23D' },
  { left: '89%', size: 13, duration: '22s', delay: '3.2s', color: '#C94242' },
  { left: '95%', size: 15, duration: '19s', delay: '7.5s', color: '#E89B2D' },
];

/** Subtle GPU-composited drifting marigold and rose petals in the background. */
export const FloatingPetals: React.FC = () => (
  <div
    className="fixed inset-0 overflow-hidden pointer-events-none z-10"
    aria-hidden="true"
  >
    {PETALS.map((petal, index) => (
      <svg
        key={index}
        viewBox="0 0 24 24"
        style={{
          left: petal.left,
          top: 0,
          width: petal.size,
          height: petal.size,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
        }}
        className="absolute petal-fall opacity-0"
      >
        <path
          d="M12 2 C17 5.5, 20 13, 12 22 C4 13, 7 5.5, 12 2 Z"
          fill={petal.color}
          opacity="0.6"
        />
        <path
          d="M12 5 C14.5 9, 14.5 14, 12 19"
          stroke="#FFF3D1"
          strokeWidth="0.7"
          fill="none"
          opacity="0.45"
        />
      </svg>
    ))}
  </div>
);

/** Sacred Ganesh / Kalash emblem for the top hero invocation and entry seal. */
export const SacredKalashEmblem: React.FC = () => (
  <svg
    viewBox="0 0 120 82"
    className="w-24 h-16 mx-auto text-[#7A1C1C]"
    aria-hidden="true"
  >
    <circle cx="60" cy="44" r="33" fill="none" stroke="#C59B27" strokeWidth="1.2" strokeDasharray="3 3" />
    <path d="M60 28 C52 14, 42 14, 38 22 C46 25, 53 27, 60 28 Z" fill="#3D6B35" stroke="#C59B27" strokeWidth="0.9" />
    <path d="M60 28 C68 14, 78 14, 82 22 C74 25, 67 27, 60 28 Z" fill="#3D6B35" stroke="#C59B27" strokeWidth="0.9" />
    <path d="M60 26 C55 10, 65 10, 60 26 Z" fill="#2E5827" stroke="#C59B27" strokeWidth="0.8" />
    <ellipse cx="60" cy="24" rx="8" ry="9" fill="#8B4513" stroke="#C59B27" strokeWidth="1.2" />
    <path
      d="M46 31 L74 31 L70 37 C79 42, 81 58, 70 66 L50 66 C39 58, 41 42, 50 37 Z"
      fill="#C59B27"
      stroke="#7A1C1C"
      strokeWidth="1.5"
    />
    <path
      d="M60 43 V57 M53 50 H67 M60 43 H65 M67 50 V55 M60 57 H55 M53 50 V45"
      fill="none"
      stroke="#7A1C1C"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <rect x="47" y="66" width="26" height="4" rx="2" fill="#7A1C1C" />
  </svg>
);

/** Rajputana Scalloped Jharokha Arch silhouette crowning the couple's grand title. */
export const JharokhaArchAccent: React.FC = () => (
  <svg
    viewBox="0 0 360 48"
    className="w-64 sm:w-80 h-10 sm:h-12 mx-auto mb-2 pointer-events-none select-none"
    aria-hidden="true"
  >
    <path
      d="M12 44 C40 44, 52 24, 82 24 C105 24, 118 14, 144 14 C160 14, 170 6, 180 3 C190 6, 200 14, 216 14 C242 14, 255 24, 278 24 C308 24, 320 44, 348 44"
      fill="none"
      stroke="#C59B27"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M36 44 C60 44, 70 30, 96 30 C118 30, 128 21, 152 21 C165 21, 174 14, 180 11 C186 14, 195 21, 208 21 C232 21, 242 30, 264 30 C290 30, 300 44, 324 44"
      fill="none"
      stroke="#7A1C1C"
      strokeWidth="1.2"
      strokeOpacity="0.65"
      strokeLinecap="round"
    />
    <circle cx="180" cy="3" r="3" fill="#7A1C1C" stroke="#C59B27" strokeWidth="1" />
  </svg>
);

/** Antique temple gold divider with a diamond lotus motif. */
export const RoyalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-6 ${className}`} aria-hidden="true">
    <div className="h-[1.5px] flex-1 max-w-[140px] bg-gradient-to-r from-transparent via-[#C59B27] to-[#7A1C1C]" />
    <svg viewBox="0 0 48 24" className="w-11 h-6 shrink-0">
      <path d="M24 2 L32 12 L24 22 L16 12 Z" fill="#7A1C1C" stroke="#C59B27" strokeWidth="1.5" />
      <circle cx="24" cy="12" r="3" fill="#FDF8F0" />
      <circle cx="8" cy="12" r="2.2" fill="#C59B27" />
      <circle cx="40" cy="12" r="2.2" fill="#C59B27" />
    </svg>
    <div className="h-[1.5px] flex-1 max-w-[140px] bg-gradient-to-l from-transparent via-[#C59B27] to-[#7A1C1C]" />
  </div>
);

/** Decorative Rajputana filigree corners for featured cards. */
export const CardCornerFiligree: React.FC = () => (
  <>
    {[
      'top-2.5 left-2.5',
      'top-2.5 right-2.5 scale-x-[-1]',
      'bottom-2.5 left-2.5 scale-y-[-1]',
      'bottom-2.5 right-2.5 scale-[-1]',
    ].map((pos, idx) => (
      <svg
        key={idx}
        viewBox="0 0 36 36"
        className={`absolute w-7 h-7 pointer-events-none text-[#C59B27]/90 ${pos}`}
        aria-hidden="true"
      >
        <path
          d="M2 24 V6 Q2 2 6 2 H24 M6 16 V7 Q6 6 7 6 H16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="6" cy="6" r="2.2" fill="#7A1C1C" />
      </svg>
    ))}
  </>
);
