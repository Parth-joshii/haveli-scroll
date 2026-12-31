export function FloralVineBorder({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 120"
      className={`pointer-events-none w-full select-none ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      {/* Left Vine Branch */}
      <path d="M0,18 Q180,68 380,44 T580,26" fill="none" stroke="#8E9B84" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M1200,18 Q1020,68 820,44 T620,26" fill="none" stroke="#8E9B84" strokeWidth="3.2" strokeLinecap="round" />
      {/* Sage Leaves */}
      {[70, 145, 225, 315, 415, 505, 695, 785, 885, 975, 1055, 1130].map((x, i) => (
        <g key={x} transform={`translate(${x}, ${32 + (i % 2) * 18}) rotate(${i % 2 === 0 ? -24 : 26})`}>
          <ellipse rx="18" ry="8" fill="#8E9B84" opacity="0.82" />
          <ellipse cx="14" cy="-12" rx="14" ry="6.5" fill="#A3B099" opacity="0.78" />
        </g>
      ))}
      {/* Dusty Rose Blooms */}
      {[175, 365, 835, 1025].map((x, i) => (
        <g key={x} transform={`translate(${x}, ${i % 2 === 0 ? 54 : 46})`}>
          <circle r="22" fill="#C98A8E" />
          <circle cx="-4" cy="-3" r="15" fill="#D9A3A7" />
          <circle cx="2" cy="2" r="9" fill="#B56E73" />
          <circle cx="0" cy="0" r="4" fill="#E8C2C4" />
        </g>
      ))}
      {/* Small White Jasmine Buds */}
      {[110, 275, 465, 735, 925, 1090].map((x) => (
        <circle key={x} cx={x} cy="36" r="5" fill="#FFFDF8" stroke="#D9A3A7" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function MarigoldGarlandRow({ count = 10 }: { count?: number }) {
  return (
    <div className="pointer-events-none flex w-full justify-between px-4" aria-hidden="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="hanging-sway flex flex-col items-center"
          style={{ animationDelay: `${idx * 0.28}s` }}
        >
          <span className="h-4 w-0.5 bg-[#8E9B84]" />
          <span className="size-4 rounded-full bg-[#F59E0B] shadow-xs" />
          <span className="size-3.5 -mt-0.5 rounded-full bg-[#E67E22] shadow-xs" />
          <span className="size-4 -mt-0.5 rounded-full bg-[#F59E0B] shadow-xs" />
          <span className="size-3 -mt-0.5 rounded-full bg-[#D97706]" />
        </div>
      ))}
    </div>
  );
}

export function GoldDivider() {
  return (
    <div className="mx-auto my-3 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 bg-[#B88A44]/55" />
      <span className="size-2 rotate-45 bg-[#B88A44]" />
      <span className="h-px w-12 bg-[#B88A44]/55" />
    </div>
  );
}
