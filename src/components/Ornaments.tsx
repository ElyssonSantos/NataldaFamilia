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
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        fill="#E5BD64"
      />
    </svg>
  );
}

export function RibbonBow({ className = '' }: IconProps) {
  return (
    <svg
      width="44"
      height="28"
      viewBox="0 0 44 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21.2 13.8C16.5 8.2 7.5 3.8 4.2 7.4C1.2 10.6 4.7 16.5 14 16.2L19 15.2L21.2 13.8Z"
        fill="#9E1D24"
      />
      <path
        d="M22.8 13.8C27.5 8.2 36.5 3.8 39.8 7.4C42.8 10.6 39.3 16.5 30 16.2L25 15.2L22.8 13.8Z"
        fill="#B6252C"
      />
      <path d="M18.5 15.5L11 26L15.6 24.4L19.5 27L21.2 16.8L18.5 15.5Z" fill="#7F141A" />
      <path d="M25.5 15.5L33 26L28.4 24.4L24.5 27L22.8 16.8L25.5 15.5Z" fill="#9E1D24" />
      <rect x="18.2" y="10.6" width="7.6" height="6.8" rx="3" fill="#DFB457" />
    </svg>
  );
}

export function PineSprig({ className = '' }: IconProps) {
  return (
    <svg
      width="120"
      height="72"
      viewBox="0 0 120 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 58C36 44 74 28 112 16"
        stroke="#275D42"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M28 49L18 32M42 42L31 24M57 35L47 17M74 29L65 11M91 23L84 7M34 46L44 63M51 38L62 55M68 31L79 47M86 24L96 39"
        stroke="#2E6F4E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="48" cy="39" r="3.8" fill="#B6252C" />
      <circle cx="55" cy="43" r="3.2" fill="#9E1D24" />
      <circle cx="88" cy="24" r="3.5" fill="#DFB457" />
    </svg>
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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckBadgeIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="10" r="9" fill="#1A4D36" />
      <path
        d="M6.2 10.2L8.7 12.7L13.8 7.5"
        stroke="#FAF4E4"
        strokeWidth="2"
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
        strokeWidth="2"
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
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
