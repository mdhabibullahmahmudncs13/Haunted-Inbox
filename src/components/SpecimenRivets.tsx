/** Metallic corner bolt rivets ("•") for stitched Frankenstein specimen plates */
export function SpecimenRivets() {
  const dotClass =
    "pointer-events-none absolute w-1.5 h-1.5 rounded-full bg-[#463f57] shadow-[inset_0_1px_1px_rgba(245,242,235,0.28)]";
  return (
    <>
      <span aria-hidden="true" className={`${dotClass} top-2.5 left-2.5`} />
      <span aria-hidden="true" className={`${dotClass} top-2.5 right-2.5`} />
      <span aria-hidden="true" className={`${dotClass} bottom-2.5 left-2.5`} />
      <span aria-hidden="true" className={`${dotClass} bottom-2.5 right-2.5`} />
    </>
  );
}

/** Custom spooky stitched Jack-o'-Lantern / Ghost emblem for the navbar */
export function SpookyEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="#121016"
        stroke="#E25518"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <path
        d="M18 7c-4.4 0-8 3.4-8 7.8v9.8c0 .6.7.9 1.2.5l2.2-1.7 2.1 1.8c.3.3.8.3 1.1 0L18 24l1.4 1.2c.3.3.8.3 1.1 0l2.1-1.8 2.2 1.7c.5.4 1.2.1 1.2-.5v-9.8C26 10.4 22.4 7 18 7Z"
        fill="#E25518"
        fillOpacity="0.22"
        stroke="#E25518"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon points="13.5,14 15.8,15.2 13.8,16.5" fill="#7CFF4E" />
      <polygon points="22.5,14 20.2,15.2 22.2,16.5" fill="#7CFF4E" />
      <path
        d="M14 19.5l1.5 1 1.5-1 1.5 1 1.5-1 1.5 1"
        stroke="#F5F2EB"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Bio-electric Frankenstein spark loading spinner */
export function ElectricSparkSpinner({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block rounded-full border-2 border-[#7CFF4E]/30 border-t-[#7CFF4E] shadow-[0_0_10px_rgba(124,255,78,0.5)] animate-spark-spin ${className}`}
    />
  );
}
