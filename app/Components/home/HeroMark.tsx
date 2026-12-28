/** Flat drawing of the Velantrio logo mark: silver blade, blue arrow, orbit. */
export function HeroMark({ className }: { className?: string }) {
  return (
    <svg viewBox="92 30 292 296" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="mark-silver" x1="105" y1="100" x2="215" y2="285" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d3d7dd" />
          <stop offset="0.5" stopColor="#7d848f" />
          <stop offset="1" stopColor="#2a2f37" />
        </linearGradient>
        <linearGradient id="mark-blue" x1="375" y1="40" x2="212" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6fd0ff" />
          <stop offset="0.45" stopColor="#0b7bff" />
          <stop offset="1" stopColor="#0b45c4" />
        </linearGradient>
        <linearGradient id="mark-shade" x1="375" y1="40" x2="225" y2="315" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2f9dff" />
          <stop offset="0.5" stopColor="#0a3fb8" />
          <stop offset="1" stopColor="#05246f" />
        </linearGradient>
        <linearGradient id="mark-ring" x1="120" y1="270" x2="365" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b929d" />
          <stop offset="0.45" stopColor="#f4f6f8" />
          <stop offset="1" stopColor="#8b929d" />
        </linearGradient>
      </defs>
      <path className="mark-blade-left" d="M103 103 157 98 233 236 206 288Z" fill="url(#mark-silver)" />
      <g className="mark-blade-right">
        <path d="M375 40 281 111 292 109 203 285 212 302Z" fill="url(#mark-blue)" />
        <path d="M375 40 212 302 218 318 248 272 341 112Z" fill="url(#mark-shade)" />
      </g>
      <path
        className="mark-orbit"
        pathLength={1}
        d="M146 238C106 262 116 285 176 280 256 272 346 214 366 150 373 124 363 107 351 106"
        stroke="url(#mark-ring)"
        strokeWidth="8"
      />
    </svg>
  );
}
