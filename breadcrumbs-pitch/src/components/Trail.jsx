// The recurring dotted breadcrumb trail motif.
// Pass an SVG path `d` in a viewBox of your choosing; dots animate in on slide entry.
import { useId } from "react";

export default function Trail({
  d,
  viewBox = "0 0 1600 900",
  className = "",
  color = "var(--trail)",
  dot = 7,
  gap = 26,
  pin = true,
  pinAt, // [x, y] where the destination pin sits
  style,
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`trail ${className}`} viewBox={viewBox} style={style} aria-hidden="true">
      <defs>
        <mask id={`m-${id}`} maskUnits="userSpaceOnUse">
          <path d={d} fill="none" stroke="#fff" strokeWidth={dot * 4} pathLength="1" className="trail-reveal" />
        </mask>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={dot}
        strokeLinecap="round"
        strokeDasharray={`0 ${gap}`}
        mask={`url(#m-${id})`}
      />
      {pin && pinAt && (
        <g className="trail-pin" transform={`translate(${pinAt[0]} ${pinAt[1]})`}>
          <circle r="22" fill="var(--accent)" opacity=".16" />
          <circle r="11" fill="var(--accent)" />
          <circle r="4.5" fill="#fff" />
        </g>
      )}
    </svg>
  );
}
