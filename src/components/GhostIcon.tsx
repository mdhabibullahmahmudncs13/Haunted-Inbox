interface GhostIconProps {
  className?: string;
}

export function GhostIcon({ className = "w-6 h-6" }: GhostIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 3C10.477 3 6 7.477 6 13v13.25c0 .7.81 1.09 1.37.66l2.63-2.02 2.45 2.18a1 1 0 0 0 1.33 0L16 25l2.22 2.07a1 1 0 0 0 1.33 0L22 24.89l2.63 2.02c.56.43 1.37.04 1.37-.66V13c0-5.523-4.477-10-10-10Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="13.5" r="1.6" fill="currentColor" />
      <circle cx="19.5" cy="13.5" r="1.6" fill="currentColor" />
      <path
        d="M13 18.5c1 .9 2 .9 3 0 1 .9 2 .9 3 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
