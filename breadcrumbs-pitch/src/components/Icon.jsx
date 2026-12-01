// Minimal line-icon set (24×24, stroke-based) so the deck has no icon dependency.
const P = {
  signal: <><path d="M5 12a10 10 0 0 1 14 0" /><path d="M8 15a5.5 5.5 0 0 1 8 0" /><circle cx="12" cy="18.5" r="1.2" /><path d="M3 3l18 18" /></>,
  maze: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h9M16 3v10M8 13v8M12 17h9" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.8-4.8" /></>,
  badge: <><rect x="5" y="3" width="14" height="18" rx="2.5" /><circle cx="12" cy="10" r="2.6" /><path d="M8.5 16.5c.8-1.6 2-2.3 3.5-2.3s2.7.7 3.5 2.3" /><path d="M10 3v2h4V3" /></>,
  athlete: <><circle cx="14" cy="4.5" r="2" /><path d="M6 21l3.5-5 3 2V12l-3-1.5L7 13" /><path d="M12.5 12l3.5 2.5 2.5-3M12.5 18l2 3" /></>,
  clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2.8h6V4" /><path d="M8.5 11l2 2 4-4M8.5 17h7" /></>,
  visitor: <><circle cx="12" cy="6" r="3" /><path d="M5.5 21c.6-4.3 3-6.5 6.5-6.5s5.9 2.2 6.5 6.5" /><path d="M17 3.5l2.5-1M19 7h2.5" /></>,
  turnRight: <><path d="M6 21v-8a4 4 0 0 1 4-4h9" /><path d="M15 5l4 4-4 4" /></>,
  elevator: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M12 3v18" /><path d="M7 10l1.5-2 1.5 2M14 14l1.5 2 1.5-2" /></>,
  door: <><path d="M4 21h16" /><rect x="5" y="3" width="6.5" height="18" /><rect x="12.5" y="3" width="6.5" height="18" /><circle cx="10" cy="12" r=".6" /><circle cx="14" cy="12" r=".6" /></>,
  trail: <><circle cx="4" cy="19" r="1.4" /><circle cx="8" cy="15" r="1.4" /><circle cx="12" cy="13" r="1.4" /><circle cx="16" cy="10" r="1.4" /><path d="M19 3a3 3 0 0 1 3 3c0 2.3-3 5-3 5s-3-2.7-3-5a3 3 0 0 1 3-3z" /></>,
  landmark: <><path d="M12 2v20" /><path d="M8 22h8" /><path d="M12 4h6l-1.5 2.5L18 9h-6" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20c.5-3.6 2.7-5.5 6-5.5s5.5 1.9 6 5.5" /><circle cx="17" cy="9" r="2.3" /><path d="M16.5 14.6c2.4.3 3.9 2 4.5 5.4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>,
  access: <><circle cx="12" cy="4" r="1.8" /><path d="M5 8l7 1.5L19 8M12 9.5V14l-3 7M12 14l3 7" /></>,
  floorplan: <><rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M3 11h7v10M10 3v4M14 11h7M14 11v4M14 19v2" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><circle cx="12" cy="7.5" r=".8" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l2.5 2.5M14.5 8.5l2 2" /></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10.5" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15.5" r="1.2" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  spark: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" /><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z" /></>,
  university: <><path d="M3 9l9-5 9 5" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" /></>,
  hospital: <><rect x="4" y="4" width="16" height="17" rx="1.5" /><path d="M12 8v6M9 11h6M9.5 21v-3h5v3" /></>,
  plane: <><path d="M2.5 13.5l19-7.5-4.5 13-4.5-4.5-3.5 3V12l9-5.5" /></>,
  convention: <><path d="M2 20h20" /><path d="M4 20V10l8-5 8 5v10" /><path d="M9 20v-6h6v6" /><path d="M8 10.5h8" /></>,
  stadium: <><ellipse cx="12" cy="8" rx="9" ry="3.5" /><path d="M3 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8" /><ellipse cx="12" cy="8" rx="4.5" ry="1.5" /></>,
  arrowRight: <><path d="M4 12h16M14 6l6 6-6 6" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  camera: <><path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" /><circle cx="12" cy="13.5" r="3.5" /></>,
  user: <><circle cx="12" cy="8.5" r="4" /><path d="M4.5 21c.7-4.4 3.5-6.8 7.5-6.8s6.8 2.4 7.5 6.8" /></>,
  check: <><path d="M5 12.5l4.5 4.5L19 7" /></>,
  expand: <><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></>,
  pin: <><path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></>,
};

export default function Icon({ name, size = 28, stroke = 1.8, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name] || P.info}
    </svg>
  );
}
