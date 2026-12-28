"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

// Animatie op de homepage (versie Motion): plattegrond, warmtepomp, leidingen, huis en zonnepanelen bouwen zich op.
// Alles is getekend in ruimtelijke coördinaten: x loopt naar rechtsonder, y naar linksonder, z omhoog.
type P3 = [number, number, number];
const S = 37;
const OX = 452;
const OY = 196;
const r = (v: number) => Math.round(v * 10) / 10;
const pt = ([x, y, z]: P3) => `${r(OX + (x - y) * 0.9 * S)} ${r(OY + ((x + y) * 0.4 - z * 0.85) * S)}`;
const line = (...p: P3[]) => `M${p.map(pt).join("L")}`;
const area = (...p: P3[]) => `${line(...p)}Z`;
/** Vlak evenwijdig aan de voorgevel (vaste y) of aan de zijgevel (vaste x). */
const front = (y: number, x: number, z: number, w: number, h: number) => area([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]);
const side = (x: number, y: number, z: number, w: number, h: number) => area([x, y, z], [x, y + w, z], [x, y + w, z + h], [x, y, z + h]);
const top = (x: number, y: number, z: number, w: number, d: number) => area([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);

const W = 10, D = 7, H = 3.6, RIDGE = 6.1, EAVE = 3.4;
/** Punt op het voorste dakvlak: a van links naar rechts, b van nok (0) naar goot (1). */
const roof = (a: number, b: number): P3 => [a, 3.5 + b * 4, RIDGE + b * (EAVE - RIDGE) + 0.02];
const panel = (col: number, row: number) => {
  const a = 2.2 + col * 1.22, b = 0.14 + row * 0.36;
  return area(roof(a, b), roof(a + 1.14, b), roof(a + 1.14, b + 0.33), roof(a, b + 0.33));
};

const rooms = [
  line([0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0], [0, 0, 0]),
  line([4, 0, 0], [4, D, 0]),
  line([4, 3.4, 0], [W, 3.4, 0]),
  line([7, 0, 0], [7, 3.4, 0]),
];
const pipes = [
  line([7.7, 8, 0.05], [7.7, 5.2, 0.05], [9, 5.2, 0.05]),
  line([7.7, 5.2, 0.05], [5.4, 5.2, 0.05], [5.4, 0.4, 0.05]),
  line([5.4, 5.2, 0.05], [1, 5.2, 0.05], [1, 3.4, 0.05], [0.3, 3.4, 0.05]),
  line([5.4, 1, 0.05], [8.5, 1, 0.05], [8.5, 0.4, 0.05]),
];

function Step({ at, kind, children }: { at: number; kind: "pop" | "rise" | "drop" | "fade"; children: ReactNode }) {
  return <g className={`hh-${kind}`} style={{ "--at": `${at}s` } as CSSProperties}>{children}</g>;
}
const Draw = ({ d, at, className }: { d: string; at: number; className: string }) => (
  <path d={d} pathLength={1} className={`hh-draw ${className}`} style={{ "--at": `${at}s` } as CSSProperties} />
);

function Radiator({ d, ribs }: { d: string; ribs: string }) {
  return <><path d={d} fill="#fffcf7" /><path d={ribs} stroke="#c9a877" strokeWidth="1.5" fill="none" /></>;
}
function Tree({ x, y, s, dark }: { x: number; y: number; s: number; dark?: boolean }) {
  const [cx, cy] = pt([x, y, 0]).split(" ").map(Number);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="34" ry="11" fill="#041f05" opacity=".5" />
      <path d="M-4 0V-40H4V0Z" fill="#8a4a26" />
      <path d="M0-138C30-134 46-108 40-82C52-62 34-34 0-34C-34-34-52-62-40-82C-46-108-30-134 0-138Z" fill={dark ? "#14585d" : "#3f8a22"} />
      <path d="M0-138C30-134 46-108 40-82C52-62 34-34 0-34C14-60 16-104 0-138Z" fill={dark ? "#1f7b7a" : "#7cc242"} />
    </g>
  );
}
function Tag({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <g className="hh-tag" transform={`translate(${x} ${y})`}>
      <rect width={w} height="36" rx="18" fill="#fff5e3" />
      <circle cx="19" cy="18" r="5" fill="#5cb50c" />
      <text x="33" y="24" fill="#1e0d01" fontSize="17" fontWeight="600">{children}</text>
    </g>
  );
}

const fan = pt([8.05, 8.6, 0.82]);
const win = (x: number, z: number) => (
  <g key={`${x}-${z}`}>
    <path d={front(D, x, z, 1.3, 1.05)} className="hh-win" />
    <path d={line([x + 0.65, D, z], [x + 0.65, D, z + 1.05])} className="hh-edge" />
  </g>
);

export function HeroHouse() {
  const [run, setRun] = useState(0);
  const [state, setState] = useState<"playing" | "paused" | "done">("playing");
  const label = { playing: "Pause animation", paused: "Play animation", done: "Replay animation" }[state];

  function press() {
    if (state === "done") setRun(run + 1);
    setState(state === "playing" ? "paused" : "playing");
  }

  return (
    <div className="hero-house" data-state={state}>
      <svg
        key={run} viewBox="0 0 1000 560" role="img" aria-label="A house being fitted with a heat pump, radiators, hot water and solar panels"
        onAnimationEnd={(e) => { if ((e.target as Element).classList.contains("hh-last")) setState("done"); }}
      >
        <g className="hh-grid">
          {Array.from({ length: 15 }, (_, i) => i * 2 - 9).map((v) => (
            <path key={v} d={`${line([v, -9, 0], [v, 19, 0])}${line([-9, v, 0], [19, v, 0])}`} />
          ))}
        </g>

        <Step at={4.3} kind="rise"><Tree x={-3.2} y={1.5} s={1} dark /><Tree x={3} y={-3.6} s={0.9} /><Tree x={9.5} y={-3.4} s={1.05} dark /></Step>

        {/* plattegrond */}
        <Step at={0.2} kind="fade"><path d={top(0, 0, 0, W, D)} fill="#5cb50c" opacity=".16" /></Step>
        {rooms.map((d, i) => <Draw key={d} d={d} at={0.2 + i * 0.35} className="hh-plan" />)}

        {/* achtermuren */}
        <Step at={4.2} kind="rise">
          <path d={side(0, 0, 0, D, H)} fill="#fcdfb4" opacity=".16" /><path d={front(0, 0, 0, W, H)} fill="#fcdfb4" opacity=".1" />
        </Step>

        {/* leidingen, radiatoren en boiler */}
        {pipes.map((d, i) => <Draw key={d} d={d} at={2.3 + i * 0.35} className="hh-pipe" />)}
        <Step at={3.3} kind="pop"><Radiator d={side(0.2, 2.4, 0.2, 2, 1)} ribs={[2.8, 3.2, 3.6, 4].map((y) => line([0.2, y, 0.2], [0.2, y, 1.2])).join("")} /></Step>
        <Step at={3} kind="pop"><Radiator d={front(0.2, 4.6, 0.2, 1.7, 1)} ribs={[5, 5.4, 5.8].map((x) => line([x, 0.2, 0.2], [x, 0.2, 1.2])).join("")} /></Step>
        <Step at={3.5} kind="pop"><Radiator d={front(0.2, 7.7, 0.2, 1.7, 1)} ribs={[8.1, 8.5, 8.9].map((x) => line([x, 0.2, 0.2], [x, 0.2, 1.2])).join("")} /></Step>
        <Step at={2.9} kind="pop">
          <g transform={`translate(${pt([9, 5, 0])})`}>
            <path d="M-19-70V-4A19 8 0 0 0 19-4V-70Z" fill="#ffecce" /><path d="M5-70V3Q19 1 19-4V-70Z" fill="#e3c79c" /><ellipse cy="-70" rx="19" ry="8" fill="#fffcf7" />
            <path d="M-19-28A19 8 0 0 0 19-28" fill="none" stroke="#ff6821" strokeWidth="4" />
          </g>
        </Step>

        {/* gevels: doorschijnend, zodat het systeem zichtbaar blijft */}
        <Step at={4.5} kind="rise">
          <path d={front(D, 0, 0, W, H)} fill="#fcdfb4" opacity=".5" />
          <path d={area([W, 0, 0], [W, D, 0], [W, D, H], [W, 3.5, RIDGE - 0.1], [W, 0, H])} fill="#ff9a5c" opacity=".5" />
          <path d={`${front(D, 0, 0, W, H)}${area([W, 0, 0], [W, D, 0], [W, D, H], [W, 3.5, RIDGE - 0.1], [W, 0, H])}`} className="hh-edge" />
          <path d={front(D, 4.5, 0, 1.1, 2)} fill="#2f7d1a" stroke="#fff5e3" strokeWidth="2" />
          <path d={front(D, 4.72, 1.15, 0.66, 0.55)} className="hh-win" />
          {[[0.8, 0.7], [2.6, 0.7], [0.8, 2.2], [2.6, 2.2], [4.45, 2.2], [6.3, 2.2], [8.1, 2.2]].map(([x, z]) => win(x, z))}
          <path d={side(W, 2.7, 2.5, 1.5, 1.2)} className="hh-win" /><path d={side(W, 1, 0.7, 1.5, 1.1)} className="hh-win" />
        </Step>

        {/* schoorsteen en dak */}
        <Step at={5.1} kind="drop">
          <path d={area(roof(-0.4, 0), roof(W + 0.4, 0), [W + 0.4, -0.5, EAVE], [-0.4, -0.5, EAVE])} fill="#a93c12" />
          <path d={front(3.7, 0.7, 5.3, 0.9, 1.9)} fill="#e2521c" /><path d={side(1.6, 2.9, 5.3, 0.8, 1.9)} fill="#a93c12" /><path d={top(0.7, 2.9, 7.2, 0.9, 0.8)} fill="#ff9a5c" />
          <path d={area(roof(-0.4, 0), roof(W + 0.4, 0), roof(W + 0.4, 1), roof(-0.4, 1))} fill="#d9502a" />
          <path d={[0.2, 0.4, 0.6, 0.8].map((b) => line(roof(-0.4, b), roof(W + 0.4, b))).join("")} stroke="#a93c12" strokeWidth="1.5" fill="none" />
          <path d={line(roof(W + 0.4, 0), [W + 0.4, -0.5, EAVE])} stroke="#fff5e3" strokeWidth="6" strokeLinecap="round" />
          <path d={line(roof(-0.4, 1), roof(W + 0.4, 1), roof(W + 0.4, 0))} stroke="#fff5e3" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        </Step>

        {/* zonnepanelen, één voor één */}
        {[0, 1].flatMap((row) => [0, 1, 2, 3, 4].map((col) => (
          <Step key={`${row}${col}`} at={6 + (row * 5 + col) * 0.11} kind="pop">
            <path d={panel(col, row)} fill={(row + col) % 2 ? "#17666c" : "#1d7f86"} stroke="#a6d2c1" strokeWidth="2" strokeLinejoin="round" />
          </Step>
        )))}

        {/* warmtepomp */}
        <Step at={1.5} kind="drop">
          <path d={top(6.7, 7.4, 0, 2.6, 1.7)} fill="#041f05" opacity=".55" />
          <path d={front(8.6, 7, 0.12, 2.1, 1.5)} fill="#fffcf7" /><path d={side(9.1, 7.7, 0.12, 0.9, 1.5)} fill="#e3c79c" /><path d={top(7, 7.7, 1.62, 2.1, 0.9)} fill="#ffecce" />
          <g transform={`matrix(${0.9 * S} ${0.4 * S} 0 ${-0.85 * S} ${fan})`}>
            <circle r=".6" fill="#0c2f33" />
            <g className="hh-fan">{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C.08.24.3.34.44.3C.36.5.1.54 0 .5Z" fill="#a6d2c1" />)}</g>
            <circle r=".1" fill="#5cb50c" />
          </g>
          <path d={front(8.6, 8.78, 1.3, 0.22, 0.18)} fill="#5cb50c" />
        </Step>

        {/* struiken vóór het huis */}
        <Step at={5} kind="rise">
          {([[1, 8, 1], [2.2, 8.2, 0.8], [3.3, 8, 0.9], [11, 6.3, 1]] as const).map(([x, y, s]) => (
            <g key={x} transform={`translate(${pt([x, y, 0])}) scale(${s})`}><path d="M-32 4Q-40-20-18-24Q-8-42 10-30Q34-28 32 4Q0 14-32 4Z" fill="#3f8a22" /><path d="M2 8Q14-10 10-30Q34-28 32 4Q18 9 2 8Z" fill="#7cc242" /></g>
          ))}
        </Step>

        <Step at={2} kind="fade"><Tag x={236} y={466} w={142}>Heat pump</Tag></Step>
        <Step at={3.7} kind="fade"><Tag x={-24} y={296} w={218}>Radiators, hot water</Tag></Step>
        <g className="hh-fade hh-last" style={{ "--at": "7.3s" } as CSSProperties}><Tag x={736} y={44} w={210}>Solar, coming soon</Tag></g>
      </svg>
      <button type="button" className="hh-button" aria-label={label} title={label} onClick={press}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={{ playing: "M9 6v12M15 6v12", paused: "M8 5.5v13l10-6.5Z", done: "M5 12a7 7 0 1 0 2.3-5.2M7 3v4h4" }[state]} />
        </svg>
      </button>
    </div>
  );
}
