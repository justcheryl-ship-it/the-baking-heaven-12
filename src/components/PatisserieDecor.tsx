import React, { useId } from 'react';

/**
 * Realistic layered satin ribbon bow in dusty pink, ivory highlight, and antique rose shading
 */
export const SatinRibbonBow: React.FC<{
  className?: string;
  variant?: 'blush' | 'ivory';
}> = ({ className = 'w-16 h-10', variant = 'blush' }) => {
  const fillMain = variant === 'blush' ? '#F2D9DF' : '#FFF8ED';
  const fillShadow = variant === 'blush' ? '#C9919F' : '#E5CFB8';
  const strokeCol = variant === 'blush' ? '#8C414D' : '#8A653E';

  return (
    <svg
      viewBox="0 0 96 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left & Right Flowing Ribbon Tails */}
      <path
        d="M44 27L22 53L31 49L35 55L47 30Z"
        fill={fillShadow}
        stroke={strokeCol}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M52 27L74 53L65 49L61 55L49 30Z"
        fill={fillShadow}
        stroke={strokeCol}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Left Loop */}
      <path
        d="M45 24C34 10 12 6 8 16C4 26 22 33 45 25Z"
        fill={fillMain}
        stroke={strokeCol}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M42 24C31 16 17 15 13 20"
        stroke={strokeCol}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Right Loop */}
      <path
        d="M51 24C62 10 84 6 88 16C92 26 74 33 51 25Z"
        fill={fillMain}
        stroke={strokeCol}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M54 24C65 16 79 15 83 20"
        stroke={strokeCol}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Silk highlight sheen */}
      <path d="M18 13C24 12 31 15 36 19" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M78 13C72 12 65 15 60 19" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      {/* Center Knot */}
      <rect
        x="43"
        y="19"
        width="10"
        height="11"
        rx="4"
        fill={fillMain}
        stroke={strokeCol}
        strokeWidth="1.2"
      />
      <path d="M45.5 22.5H50.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
};

export const AntiqueCornerFlourish: React.FC<{
  className?: string;
  position?: 'tl' | 'tr' | 'bl' | 'br';
}> = ({ className = 'w-7 h-7', position = 'tl' }) => {
  const rotateMap = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  };
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`${className} ${rotateMap[position]}`}
      aria-hidden="true"
    >
      <path
        d="M3 30V9C3 5.7 5.7 3 9 3H30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M7 22C7 13 13 7 22 7"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeDasharray="2 2.5"
      />
      <circle cx="8" cy="8" r="2" fill="currentColor" opacity="0.65" />
    </svg>
  );
};

export const FloralLaceBorder: React.FC<{ className?: string }> = ({ className = 'w-full h-6' }) => {
  const patternId = useId();
  return (
    <svg
      viewBox="0 0 480 24"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <pattern id={patternId} x="0" y="0" width="40" height="24" patternUnits="userSpaceOnUse">
        <path
          d="M0 4 Q10 20 20 4 Q30 20 40 4"
          stroke="#C9919F"
          strokeWidth="1.1"
          fill="rgba(255,248,237,0.75)"
        />
        <circle cx="10" cy="8" r="1.3" fill="#C5A17B" />
        <circle cx="30" cy="8" r="1.3" fill="#C5A17B" />
        <circle cx="20" cy="4" r="1.5" fill="#8C414D" opacity="0.45" />
      </pattern>
      <rect width="480" height="24" fill={`url(#${patternId})`} />
    </svg>
  );
};

export const StitchedHeartSvg: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5C12 20.5 4 14.8 4 9.3C4 6.6 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.5C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.6 20 9.3C20 14.8 12 20.5 12 20.5Z"
      fill="#F2D9DF"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeDasharray="2.5 1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const SewingButtonDetail: React.FC<{
  className?: string;
  tone?: 'cream' | 'chocolate' | 'blush';
}> = ({ className = 'w-5 h-5', tone = 'cream' }) => {
  const palette = {
    cream: { bg: '#FFF8ED', border: '#C5A17B', thread: '#8C414D' },
    chocolate: { bg: '#4D302B', border: '#C5A17B', thread: '#FFF8ED' },
    blush: { bg: '#F2D9DF', border: '#C9919F', thread: '#4D302B' },
  }[tone];

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={palette.bg} stroke={palette.border} strokeWidth="1.2" />
      <circle cx="12" cy="12" r="7.5" stroke={palette.border} strokeWidth="0.7" opacity="0.7" />
      <circle cx="9.5" cy="9.5" r="1" fill={palette.thread} />
      <circle cx="14.5" cy="9.5" r="1" fill={palette.thread} />
      <circle cx="9.5" cy="14.5" r="1" fill={palette.thread} />
      <circle cx="14.5" cy="14.5" r="1" fill={palette.thread} />
      <path d="M9.5 9.5L14.5 14.5M14.5 9.5L9.5 14.5" stroke={palette.thread} strokeWidth="0.8" />
    </svg>
  );
};

export const OrnamentalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#C5A17B]" />
    <svg viewBox="0 0 36 16" fill="none" className="w-9 h-4 text-[#8C414D]">
      <path
        d="M18 14C18 14 11 9.4 11 5.2C11 3.3 12.5 2 14.2 2C15.7 2 17 2.9 18 4.2C19 2.9 20.3 2 21.8 2C23.5 2 25 3.3 25 5.2C25 9.4 18 14 18 14Z"
        fill="#F2D9DF"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="8" r="1.2" fill="#C5A17B" />
      <circle cx="32" cy="8" r="1.2" fill="#C5A17B" />
    </svg>
    <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#C5A17B]" />
  </div>
);

export const CheesecakeIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20',
}) => (
  <svg viewBox="0 0 88 88" fill="none" className={className} aria-hidden="true">
    {/* Cake plate */}
    <ellipse cx="44" cy="67" rx="32" ry="6" fill="#F2D9DF" stroke="#C5A17B" strokeWidth="1.3" />
    {/* Cheesecake wedge */}
    <path
      d="M20 58L66 58L66 36L20 46Z"
      fill="#FFF8ED"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Biscuit crust base */}
    <path
      d="M20 55L66 55L66 60L20 60Z"
      fill="#C5A17B"
      opacity="0.45"
    />
    {/* Top surface */}
    <path
      d="M20 46L66 36L46 27L20 46Z"
      fill="#F2D9DF"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Glaze drip */}
    <path
      d="M25 45C27 50 30 50 32 44C35 49 38 48 40 42C44 47 48 45 50 40"
      stroke="#8C414D"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Berry garnish on top */}
    <circle cx="44" cy="31" r="4" fill="#8C414D" stroke="currentColor" strokeWidth="1.1" />
    <path d="M44 27C45 24 47 23 48.5 23.5" stroke="#4D302B" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const PipingBagIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M28 8L14 28L8 22L28 8Z"
      fill="#F2D9DF"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M10.5 24.5L7 29" stroke="#C5A17B" strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M5 31.5C6.5 29.5 9.5 30 10.5 32"
      stroke="#8C414D"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

export const StrawberrySketchIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 30C12 26 9 20 10.5 14.5C11.7 10.5 15 10 18 10C21 10 24.3 10.5 25.5 14.5C27 20 24 26 18 30Z"
      fill="#F2D9DF"
      stroke="#8C414D"
      strokeWidth="1.3"
    />
    <path
      d="M13 10.5C15 8 18 6 18 6C18 6 21 8 23 10.5"
      stroke="#4D302B"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="15" cy="17" r="0.8" fill="#8C414D" />
    <circle cx="20.5" cy="17.5" r="0.8" fill="#8C414D" />
    <circle cx="18" cy="22.5" r="0.8" fill="#8C414D" />
  </svg>
);

export const CakeSliceSketchIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 26H29V15L19 9L7 17V26Z"
      fill="#FFF8ED"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M7 17H29" stroke="#C9919F" strokeWidth="1.2" />
    <path d="M7 21.5H29" stroke="#C5A17B" strokeWidth="1.1" strokeDasharray="2 2" />
    <circle cx="19" cy="8" r="2" fill="#8C414D" />
  </svg>
);

export const EgglessPromiseIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 6C14.5 6 10.5 14.5 10.5 22.5C10.5 28.8 14.7 33 20 33C25.3 33 29.5 28.8 29.5 22.5C29.5 14.5 25.5 6 20 6Z"
      stroke="currentColor"
      strokeWidth="1.35"
    />
    <path
      d="M15.5 22.5C18 19.5 22.5 17 26.5 17.5C25.5 22 21.8 26 16.5 26"
      stroke="#C5A17B"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 31L28 11" stroke="#8C414D" strokeWidth="1.35" strokeLinecap="round" />
  </svg>
);

export const FreshlyMadeIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 21H29L26.5 32.5H13.5L11 21Z"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path d="M16 21V32.5M20 21V32.5M24 21V32.5" stroke="#C5A17B" strokeWidth="1.1" />
    <path
      d="M10.5 21C9.5 17.5 12.5 15 15.5 15.5C16.5 12.5 23.5 12.5 24.5 15.5C27.5 15 30.5 17.5 29.5 21"
      fill="#F2D9DF"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="10.5" r="2.2" fill="#8C414D" />
  </svg>
);

export const CustomisedLoveIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 31.5C20 31.5 9 24 9 16.2C9 12.5 11.8 10 15 10C17.2 10 19 11.3 20 13.2C21 11.3 22.8 10 25 10C28.2 10 31 12.5 31 16.2C31 24 20 31.5 20 31.5Z"
      fill="#F2D9DF"
      stroke="#8C414D"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 17.5C17 15.5 19.5 15.5 20 17C20.5 15.5 23 15.5 24.5 17.5"
      stroke="#4D302B"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

export const BakedScratchIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M28.5 11.5L18 22M28.5 11.5C31 14 27 21 21.5 23.5C18.5 24.8 16.2 24.2 15.2 23.2C14.2 22.2 13.6 19.9 14.9 16.9C17.4 11.4 24.4 7.4 28.5 11.5Z"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.2 23.2L9.5 28.9C8.8 29.6 8.8 30.7 9.5 31.4C10.2 32.1 11.3 32.1 12 31.4L17.7 25.7"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    />
    <path d="M21 13C24 14 26 16 27 19" stroke="#C5A17B" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const CupcakeIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 17H24L22 26.5H10L8 17Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M12.5 17V26.5M16 17V26.5M19.5 17V26.5" stroke="#C5A17B" strokeWidth="1.1" />
    <path
      d="M7.5 17C7 14 9.5 12 12 12.5C13 9.5 19 9.5 20 12.5C22.5 12 25 14 24.5 17"
      fill="#F2D9DF"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="7.5" r="2" fill="#8C414D" />
  </svg>
);

export const BotanicalRoseSketchSvg: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    {/* Stem & leaves */}
    <path d="M22 22V39" stroke="#4D302B" strokeWidth="1.25" strokeLinecap="round" />
    <path
      d="M22 31C17 31 14 28 14 25C17 25 20 27 22 31Z"
      fill="#F2D9DF"
      stroke="#4D302B"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M22 28C27 28 30 25 30 22C27 22 24 24 22 28Z"
      fill="#F2D9DF"
      stroke="#4D302B"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    {/* Layered rose bloom */}
    <path
      d="M22 22C16.5 22 13 18 14 13.5C14.7 10.5 18 9 22 9C26 9 29.3 10.5 30 13.5C31 18 27.5 22 22 22Z"
      fill="#F2D9DF"
      stroke="#9B2335"
      strokeWidth="1.25"
    />
    <path
      d="M17.5 14C18.5 11.5 23.5 11.5 25 14C26 16 23.8 18 21.5 17.5C19.5 17 19 15 21 14.2C22.2 13.8 23 14.5 22.8 15.3"
      stroke="#9B2335"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
  </svg>
);

export const ScallopedSectionDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const dividerId = useId();
  return (
    <div className={`w-full overflow-hidden flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 18" preserveAspectRatio="none" fill="none" className="w-full max-w-2xl h-4">
        <pattern id={dividerId} x="0" y="0" width="30" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q15 16 30 4"
            stroke="#C5A17B"
            strokeWidth="1.1"
            fill="none"
          />
          <circle cx="15" cy="11" r="1.3" fill="#C9919F" />
        </pattern>
        <rect width="600" height="18" fill={`url(#${dividerId})`} />
      </svg>
    </div>
  );
};

