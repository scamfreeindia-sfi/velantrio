type Vec = [number, number, number];

const R = 280;
const C = 320;
const RAD = Math.PI / 180;
const VIEW_LON = 48;
const VIEW_LAT = 22;

/** Latitude/longitude to a unit vector, rotated so the viewer looks at VIEW_LAT/VIEW_LON. */
function toVec(lat: number, lon: number): Vec {
  const p = lat * RAD;
  const l = (lon - VIEW_LON) * RAD;
  const t = VIEW_LAT * RAD;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.sin(p);
  const z = Math.cos(p) * Math.cos(l);
  return [x, y * Math.cos(t) - z * Math.sin(t), y * Math.sin(t) + z * Math.cos(t)];
}

const project = ([x, y]: Vec, k = 1) => `${(C + x * R * k).toFixed(1)} ${(C - y * R * k).toFixed(1)}`;

// Dots share three paths, grouped by depth, to keep the markup small.
const depth = ["", "", ""];
for (let lat = -84; lat <= 84; lat += 6) {
  const count = Math.max(6, Math.round(60 * Math.cos(lat * RAD)));
  for (let i = 0; i < count; i++) {
    const v = toVec(lat, (i * 360) / count);
    if (v[2] > 0.04) depth[Math.min(2, Math.floor(v[2] * 3))] += `M${project(v)}h0`;
  }
}

const hub = toVec(30.7, 76.7); // Mohali
const markets = [toVec(51.5, -0.1), toVec(52.5, 13.4), toVec(1.35, 103.8), toVec(25.2, 55.3)];

function arc(a: Vec, b: Vec) {
  const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  let d = "";
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const p = Math.sin((1 - t) * w) / Math.sin(w);
    const q = Math.sin(t * w) / Math.sin(w);
    const v = a.map((n, k) => n * p + b[k] * q) as Vec;
    d += `${i ? "L" : "M"}${project(v, 1 + 0.22 * w * Math.sin(Math.PI * t))}`;
  }
  return d;
}

export function HeroGlobe({ className }: { className?: string }) {
  const [hx, hy] = project(hub).split(" ").map(Number);
  return (
    <svg viewBox="0 0 640 640" className={className} aria-hidden fill="none" strokeLinecap="round">
      <defs>
        <radialGradient id="globe-fill" cx="65%" cy="25%" r="80%">
          <stop offset="0" stopColor="#2f7bf0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#081833" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={R} fill="url(#globe-fill)" stroke="#8fb8f5" strokeOpacity="0.25" />
      {depth.map((d, i) => (
        <path key={i} d={d} stroke="#b9d3fa" strokeWidth={2.4 + i * 0.5} strokeOpacity={0.25 + i * 0.22} />
      ))}
      {markets.map((m) => (
        <g key={project(m)}>
          <path d={arc(hub, m)} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.75" />
          <path d={`M${project(m)}h0`} stroke="#ffffff" strokeWidth="9" />
        </g>
      ))}
      <circle cx={hx} cy={hy} r="15" fill="#ffffff" fillOpacity="0.2" />
      <circle cx={hx} cy={hy} r="7" fill="#ffffff" />
      <text x={hx + 22} y={hy + 6} fill="#ffffff" fontSize="18" fontWeight="600">Mohali</text>
    </svg>
  );
}
