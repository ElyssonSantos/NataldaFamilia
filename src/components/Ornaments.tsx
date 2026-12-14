interface IconProps {
  className?: string;
}

export function GoldStar({ className = '' }: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5L14.5 9.5L22.5 12L14.5 14.5L12 22.5L9.5 14.5L1.5 12L9.5 9.5L12 1.5Z"
        fill="#FFC94A"
      />
      <path
        d="M12 4.5L13.6 10.4L19.5 12L13.6 13.6L12 19.5L10.4 13.6L4.5 12L10.4 10.4L12 4.5Z"
        fill="#FFF1D2"
        opacity="0.7"
      />
    </svg>
  );
}

export function RibbonBow({ className = '' }: IconProps) {
  return (
    <svg
      width="56"
      height="34"
      viewBox="0 0 56 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M26.5 16.5C20.5 9.5 8.5 3.5 4.2 8.2C0.5 12.2 5.2 20.2 17.5 19.5L24 18.2L26.5 16.5Z"
        fill="#C51019"
      />
      <path
        d="M29.5 16.5C35.5 9.5 47.5 3.5 51.8 8.2C55.5 12.2 50.8 20.2 38.5 19.5L32 18.2L29.5 16.5Z"
        fill="#DF1B25"
      />
      <path
        d="M10 10.2C14.5 9.6 20 12.2 23.5 15.8"
        stroke="#FF9EA3"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M46 10.2C41.5 9.6 36 12.2 32.5 15.8"
        stroke="#FF9EA3"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M23.5 18.5L13.5 32.5L19.5 30.2L24.5 33.5L26.5 20L23.5 18.5Z" fill="#790A10" />
      <path d="M32.5 18.5L42.5 32.5L36.5 30.2L31.5 33.5L29.5 20L32.5 18.5Z" fill="#A60D15" />
      <rect x="23" y="12" width="10" height="9" rx="4" fill="#FFC94A" stroke="#BC760D" strokeWidth="1.2" />
    </svg>
  );
}

export function HollyAccent({ className = '' }: IconProps) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 17C8 14 4 9 7 5C11 6 16 10 17 15L14 17Z"
        fill="#08722D"
        stroke="#032719"
        strokeWidth="1"
      />
      <path
        d="M16 17C22 14 27 16 28 21C23 23 18 22 15 19L16 17Z"
        fill="#0A8A37"
        stroke="#032719"
        strokeWidth="1"
      />
      <circle cx="14.5" cy="18" r="3" fill="#C51019" />
      <circle cx="18.5" cy="15.5" r="2.8" fill="#DF1B25" />
      <circle cx="17.5" cy="20.5" r="2.6" fill="#790A10" />
    </svg>
  );
}

export function PineSprig({ className = '' }: IconProps) {
  return (
    <svg
      width="160"
      height="90"
      viewBox="0 0 160 90"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 76C45 56 96 34 150 18"
        stroke="#08722D"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M28 65L16 42M46 57L33 32M66 49L53 23M86 41L75 14M108 32L98 7M129 25L122 4M36 61L50 83M58 52L73 74M80 43L94 64M104 34L117 53"
        stroke="#0E8C3B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="44" cy="54" r="5" fill="#FFC94A" />
      <circle cx="44" cy="54" r="9" fill="#FFC94A" opacity="0.22" />
      <circle cx="98" cy="34" r="4.5" fill="#C51019" />
      <circle cx="105" cy="39" r="3.8" fill="#790A10" />
      <circle cx="132" cy="23" r="4.5" fill="#FFC94A" />
      <circle cx="132" cy="23" r="8" fill="#FFC94A" opacity="0.25" />
    </svg>
  );
}

export function FairyLightGarland({ className = '' }: IconProps) {
  const bulbs = [
    { x: 40, y: 18, c: '#FFC94A', d: '0s' },
    { x: 110, y: 26, c: '#FFF1D2', d: '0.7s' },
    { x: 185, y: 20, c: '#FFC94A', d: '1.3s' },
    { x: 265, y: 27, c: '#FF7D7D', d: '0.4s' },
    { x: 345, y: 19, c: '#FFC94A', d: '1.1s' },
    { x: 425, y: 26, c: '#FFF1D2', d: '0.9s' },
    { x: 505, y: 19, c: '#FFC94A', d: '0.2s' },
    { x: 580, y: 25, c: '#FF7D7D', d: '1.5s' },
  ];

  return (
    <svg
      width="620"
      height="42"
      viewBox="0 0 620 42"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 10C90 32 190 32 310 14C430 32 530 32 620 10"
        stroke="#08722D"
        strokeWidth="3"
        opacity="0.7"
      />
      {bulbs.map((b) => (
        <g key={b.x} style={{ animationDelay: b.d }} className="animate-twinkle origin-center">
          <circle cx={b.x} cy={b.y} r="8" fill={b.c} opacity="0.25" />
          <circle cx={b.x} cy={b.y} r="4" fill={b.c} />
        </g>
      ))}
    </svg>
  );
}

export function SectionGarlandDivider({ tone = 'pine' }: { tone?: 'pine' | 'red' }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-6 w-full items-center justify-center overflow-hidden"
    >
      <div
        className={[
          'h-[3px] w-full',
          tone === 'red'
            ? 'bg-gradient-to-r from-transparent via-[#FFC94A]/70 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#FFC94A]/55 to-transparent',
        ].join(' ')}
      />
      <div className="absolute flex items-center gap-4 rounded-full border border-[#FFC94A]/45 bg-[#032719] px-4 py-1 shadow-md">
        <GoldStar className="h-3.5 w-3.5" />
        <span className="h-2 w-2 rounded-full bg-[#C51019]" />
        <GoldStar className="h-4 w-4" />
        <span className="h-2 w-2 rounded-full bg-[#08722D]" />
        <GoldStar className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

export function ArrowRightIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckBadgeIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="10" fill="#FFC94A" />
      <path
        d="M6.8 11.2L9.6 14L15.4 8.2"
        stroke="#032719"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 5.2L17.2 11L7.5 16.8V5.2Z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
      <rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
    </svg>
  );
}

export function ChevronIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
