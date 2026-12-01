// Stylized indoor floor plan with a breadcrumb trail that advances step by step.
// Purely illustrative — swap for a Figma screenshot via the Experience slide if preferred.
const SEGMENTS = [
  "M58 392 L58 246",                          // start → yellow pole
  "M58 246 L182 246",                         // turn right → elevator
  "M182 246 L182 132 L246 132 L246 92",       // floor 5 → past double doors → destination
];
const STOPS = [
  [58, 246],
  [182, 246],
  [246, 92],
];

export default function IndoorMap({ active = 0, destination = "Destination" }) {
  const floor = active >= 2 ? "Floor 5" : "Floor 1";
  const [yx, yy] = STOPS[active];
  return (
    <svg viewBox="0 0 300 430" className="indoor-map" aria-label="Illustrative indoor map with breadcrumb trail">
      {/* rooms */}
      <rect x="0" y="0" width="300" height="430" fill="var(--map-bg)" />
      <g fill="var(--map-room)" stroke="var(--map-line)" strokeWidth="1.5">
        <rect x="12" y="12" width="110" height="84" rx="8" />
        <rect x="132" y="12" width="74" height="84" rx="8" />
        <rect x="216" y="12" width="72" height="56" rx="8" />
        <rect x="88" y="150" width="70" height="72" rx="8" />
        <rect x="212" y="162" width="76" height="62" rx="8" />
        <rect x="88" y="272" width="200" height="74" rx="8" />
        <rect x="88" y="356" width="200" height="62" rx="8" />
        <rect x="12" y="120" width="22" height="300" rx="6" />
      </g>
      {/* landmarks */}
      <g>
        <circle cx="76" cy="246" r="7" fill="var(--yellow)" stroke="#C9A400" strokeWidth="1.5" />
        <rect x="190" y="234" width="22" height="24" rx="4" fill="#fff" stroke="var(--navy)" strokeWidth="1.5" />
        <path d="M201 238v16M197 242l4-4 4 4M197 250l4 4 4-4" stroke="var(--navy)" strokeWidth="1.3" fill="none" />
        <g stroke="var(--navy)" strokeWidth="2.5" strokeLinecap="round">
          <path d="M170 172 L170 188" />
          <path d="M194 172 L194 188" />
        </g>
      </g>
      {/* ghost route */}
      <path d={SEGMENTS.join(" ")} fill="none" stroke="var(--map-line)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 11" />
      {/* walked route */}
      {SEGMENTS.slice(0, active + 1).map((d, i) => (
        <path key={`${i}-${active}`} d={d} pathLength="1" className="walk" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
      ))}
      {SEGMENTS.slice(0, active + 1).map((d, i) => (
        <path key={`dots-${i}`} d={d} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 11" />
      ))}
      {/* destination */}
      <g transform="translate(246 80)">
        <path d="M0 14s11-9.5 11-18a11 11 0 0 0-22 0c0 8.5 11 18 11 18z" fill="var(--navy)" />
        <circle cy="-4" r="4" fill="#fff" />
      </g>
      {/* you are here */}
      <g transform={`translate(${yx} ${yy})`} className="you">
        <circle r="15" fill="var(--accent)" opacity=".18" className="pulse" />
        <circle r="7.5" fill="var(--accent)" stroke="#fff" strokeWidth="3" />
      </g>
      {/* floor badge */}
      <g transform="translate(212 392)">
        <rect width="76" height="26" rx="13" fill="var(--navy)" />
        <text x="38" y="17.5" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">{floor}</text>
      </g>
      <text x="246" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--navy)" opacity={active === 2 ? 1 : 0.55}>
        {destination}
      </text>
    </svg>
  );
}
