import type { CSSProperties, ReactNode } from "react";

// Bouwstenen die de animaties op de homepage delen. De bewegingen staan in globals.css (.hh-*).
// Zonder animatie (prefers-reduced-motion) blijft altijd het eindbeeld staan.
export const at = (seconds: number, more?: CSSProperties) => ({ "--at": `${seconds}s`, ...more }) as CSSProperties;

export function Step({ at: start, kind, children }: { at: number; kind: "pop" | "rise" | "drop" | "fade"; children: ReactNode }) {
  return <g className={`hh-${kind}`} style={at(start)}>{children}</g>;
}
export const Draw = ({ d, at: start, className }: { d: string; at: number; className: string }) => (
  <path d={d} pathLength={1} className={`hh-draw ${className}`} style={at(start)} />
);

export function Tag({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <g className="hh-tag" transform={`translate(${x} ${y})`}>
      <rect width={w} height="36" rx="18" fill="#fff5e3" />
      <circle cx="19" cy="18" r="5" fill="#5cb50c" />
      <text x="33" y="24" fill="#1e0d01" fontSize="17" fontWeight="600">{children}</text>
    </g>
  );
}

/** Ventilator van de warmtepomp, straal 0,6. */
export function Fan({ style }: { style?: CSSProperties }) {
  return (
    <>
      <circle r=".6" fill="#0c2f33" />
      <g className="hh-fan" style={style}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C.08.24.3.34.44.3C.36.5.1.54 0 .5Z" fill="#a6d2c1" />)}</g>
      <circle r=".1" fill="#5cb50c" />
    </>
  );
}
