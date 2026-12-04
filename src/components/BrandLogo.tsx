interface BrandLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  className?: string;
}

/**
 * Transparent-background refined brand emblem for FIZAH.KNITS
 * featuring the yarn ball, crossed knitting needles, and floral elements.
 */
export function BrandLogo({
  compact = false,
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center shrink-0 ${
        compact ? 'gap-1.5 sm:gap-2.5' : 'gap-2.5'
      } ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'h-7 w-7 sm:h-8 sm:w-8 shrink-0' : 'h-10 w-10 shrink-0'}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="26" fill="#F5E6EA" fillOpacity="0.85" />
        {/* Crossed Knitting Needles */}
        <line
          x1="10"
          y1="52"
          x2="54"
          y2="10"
          stroke="#76546A"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="12"
          x2="54"
          y2="54"
          stroke="#76546A"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="54" cy="10" r="3.2" fill="#30262B" />
        <circle cx="10" cy="12" r="3.2" fill="#30262B" />

        {/* Central Yarn Ball */}
        <circle cx="32" cy="33" r="15.5" fill="#C58F9D" />
        <path
          d="M19 26 C26 21, 38 21, 45 27"
          stroke="#FFF9F3"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M17.5 34 C26 29, 38 30, 46.5 36"
          stroke="#FFF9F3"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M21 42 C28 37, 37 39, 43 43"
          stroke="#FFF9F3"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M27 19 C25 27, 25 38, 29 48"
          stroke="#76546A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Trailing Yarn Strand */}
        <path
          d="M19 42 C11 46, 12 55, 22 56"
          stroke="#C58F9D"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Botanical Leaves & Lavender Blossom */}
        <ellipse
          cx="43"
          cy="47"
          rx="4.6"
          ry="2"
          transform="rotate(-25 43 47)"
          fill="#9EB397"
        />
        <ellipse
          cx="50"
          cy="43"
          rx="4.6"
          ry="2"
          transform="rotate(22 50 43)"
          fill="#9EB397"
        />
        <g transform="translate(46.5 45)">
          <circle cx="0" cy="-4.2" r="2.9" fill="#DCD2F0" />
          <circle cx="4" cy="-1.3" r="2.9" fill="#DCD2F0" />
          <circle cx="2.5" cy="3.4" r="2.9" fill="#DCD2F0" />
          <circle cx="-2.5" cy="3.4" r="2.9" fill="#DCD2F0" />
          <circle cx="-4" cy="-1.3" r="2.9" fill="#DCD2F0" />
          <circle cx="0" cy="0" r="2.1" fill="#76546A" />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.05em] text-[#30262B] whitespace-nowrap ${
            compact ? 'text-[17px] sm:text-xl lg:text-2xl' : 'text-xl sm:text-2xl'
          }`}
        >
          FIZAH.KNITS
        </span>
        {showTagline && (
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#76546A] whitespace-nowrap">
            HANDMADE WITH LOVE
          </span>
        )}
      </span>
    </span>
  );
}
