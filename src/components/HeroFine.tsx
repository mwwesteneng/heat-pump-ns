import { Draw, Fan, Step, at } from "./heroParts";
import { area, front, line, pt, S, side, top, type P3 } from "./iso";

// Animatie op de homepage, Motion 2: dezelfde opbouw als HeroHouse, met een modern huis met glazen kopgevel en fijnere lijnen.
// Na de opbouw blijft hij lopen: stroom van zonnepanelen naar batterij en warmtepomp, warmte naar radiatoren, boiler en vloerverwarming.
const W = 10, D = 7, H = 4, RIDGE = 6.4;
/** Punt op het voorste dakvlak: a van links naar rechts, b van nok (0) naar goot (1). */
const roof = (a: number, b: number): P3 => [a, 3.5 + b * 3.5, RIDGE + b * (H - RIDGE)];
const panel = (col: number, row: number) => {
  const a = 1.7 + col * 1.12, b = 0.13 + row * 0.36;
  const p = (da: number, db: number) => roof(a + da, b + db);
  return {
    face: area(p(0, 0), p(1.07, 0), p(1.07, 0.34), p(0, 0.34)),
    cells: line(p(0.357, 0), p(0.357, 0.34)) + line(p(0.713, 0), p(0.713, 0.34)) + line(p(0, 0.113), p(1.07, 0.113)) + line(p(0, 0.227), p(1.07, 0.227)),
  };
};
const array = area(roof(1.7, 0.13), roof(8.37, 0.13), roof(8.37, 0.83), roof(1.7, 0.83));
const gable = area([W, 0, 0], [W, D, 0], [W, D, H], [W, 3.5, RIDGE], [W, 0, H]);

const rooms = [
  line([0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0], [0, 0, 0]),
  line([4, 0, 0], [4, D, 0]),
  line([4, 3.4, 0], [W, 3.4, 0]),
  line([7, 0, 0], [7, 3.4, 0]),
];
const pipes = [
  line([7.9, 8, 0.05], [7.9, 5.2, 0.05], [9, 5.2, 0.05]),
  line([7.9, 5.2, 0.05], [5.4, 5.2, 0.05], [5.4, 0.4, 0.05]),
  line([5.4, 5.2, 0.05], [1, 5.2, 0.05], [1, 3.4, 0.05], [0.3, 3.4, 0.05]),
  line([5.4, 1, 0.05], [8.5, 1, 0.05], [8.5, 0.4, 0.05]),
];
/** Vloerverwarming: lussen in de voorste en de achterste kamer. */
const floors = [
  line([7.9, 6.75, 0.04], [9.6, 6.75, 0.04], [9.6, 6.25, 0.04], [4.4, 6.25, 0.04], [4.4, 5.75, 0.04], [7.4, 5.75, 0.04]),
  line([5.4, 4.6, 0.04], [8.3, 4.6, 0.04], [8.3, 4, 0.04], [5.8, 4, 0.04]),
  line([5.4, 3, 0.04], [9.6, 3, 0.04], [9.6, 2.5, 0.04], [5.9, 2.5, 0.04], [5.9, 2, 0.04], [9.6, 2, 0.04], [9.6, 1.5, 0.04], [5.9, 1.5, 0.04]),
];
/** Stroom: over de dakrand en langs de hoek naar de batterij, en van de batterij naar de warmtepomp. */
const solarToBattery = line(roof(8.42, 0.5), roof(W, 0.5), [W, D, H], [W, D, 0.05], [W, 4, 0.05]);
const batteryToPump = line([10.4, 4, 0.05], [10.4, 8.15, 0.05], [9.2, 8.15, 0.05]);

/** Ramen in de voorgevel: x, z, breedte, hoogte, aantal ruiten. */
const windows = [[0.7, 0.25, 3, 1.65, 2], [0.7, 2.5, 3, 1.05, 2], [6.5, 2.5, 2.9, 1.05, 2]];

function Radiator({ d, ribs }: { d: string; ribs: string }) {
  return <><path d={d} fill="#fffcf7" /><path d={ribs} stroke="#e3c79c" strokeWidth="1" fill="none" /></>;
}
function Tree({ x, y, s, dark }: { x: number; y: number; s: number; dark?: boolean }) {
  const [cx, cy] = pt([x, y, 0]).split(" ").map(Number);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <ellipse cy="1" rx="30" ry="9" fill="url(#hf-shadow)" />
      <path d="M0 0V-84M0-44L13-60M0-56L-11-70" stroke="#a8643c" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cy="-92" rx="34" ry="46" fill={dark ? "url(#hf-teal)" : "url(#hf-leaf)"} fillOpacity=".94" />
    </g>
  );
}
function Shrub({ x, y, s }: { x: number; y: number; s: number }) {
  return <g transform={`translate(${pt([x, y, 0])}) scale(${s})`}><ellipse cy="5" rx="24" ry="7" fill="url(#hf-shadow)" /><circle cx="-9" cy="-8" r="12" fill="url(#hf-leaf)" /><circle cx="8" cy="-10" r="15" fill="url(#hf-leaf)" /></g>;
}
/** Label met een dunne lijn naar het onderdeel. */
function Label({ x, y, w, to, start, children }: { x: number; y: number; w: number; to: [number, number, number]; start: number; children: string }) {
  const [bend, px, py] = to;
  return (
    <g className="hh-tag">
      <Draw d={`M${bend < x ? x : x + w} ${y + 17}H${bend}L${px} ${py}`} at={start} className="hh-lead" />
      <Step at={start} kind="fade">
        <circle cx={px} cy={py} r="7" fill="#fff5e3" fillOpacity=".25" /><circle cx={px} cy={py} r="3.5" fill="#fff5e3" />
        <rect x={x} y={y} width={w} height="34" rx="17" fill="#0a3a0d" stroke="#fff5e3" strokeOpacity=".45" strokeWidth="1.25" />
        <text x={x + w / 2} y={y + 22.5} textAnchor="middle" fill="#fff5e3" fontSize="16" fontWeight="500">{children}</text>
      </Step>
    </g>
  );
}

/** Lichtstrepen die over een leiding of kabel blijven lopen: een vage staart met een heldere kop. */
function Flow({ d, at: start, className }: { d: string; at: number; className: string }) {
  return <g className={className}><path d={d} className="hh-flow" style={at(start)} /><path d={d} className="hh-flow hh-head" style={at(start)} /></g>;
}

export function HeroFine() {
  return (
    <>
      <defs>
        <linearGradient id="hf-roof" x1="0" y1="0" x2=".5" y2="1"><stop stopColor="#ef7a4c" /><stop offset="1" stopColor="#c94f2a" /></linearGradient>
        <linearGradient id="hf-wall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff5e3" stopOpacity=".95" /><stop offset="1" stopColor="#fcdfb4" stopOpacity=".5" /></linearGradient>
        <linearGradient id="hf-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#cfe9dd" stopOpacity=".34" /><stop offset="1" stopColor="#7fb9ae" stopOpacity=".12" /></linearGradient>
        <linearGradient id="hf-light" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffcf62" /><stop offset="1" stopColor="#ff9f45" stopOpacity=".88" /></linearGradient>
        <linearGradient id="hf-panel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1f6a72" /><stop offset="1" stopColor="#0d3339" /></linearGradient>
        <linearGradient id="hf-leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a5da66" /><stop offset="1" stopColor="#3f8a22" /></linearGradient>
        <linearGradient id="hf-teal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3f9b97" /><stop offset="1" stopColor="#14585d" /></linearGradient>
        <linearGradient id="hf-unit" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffffff" /><stop offset="1" stopColor="#f3e6cf" /></linearGradient>
        <radialGradient id="hf-shadow"><stop stopColor="#021503" stopOpacity=".65" /><stop offset="1" stopColor="#021503" stopOpacity="0" /></radialGradient>
        <radialGradient id="hf-warm"><stop stopColor="#ff8a47" stopOpacity=".6" /><stop offset="1" stopColor="#ff8a47" stopOpacity=".08" /></radialGradient>
        <radialGradient id="hf-fade" gradientUnits="userSpaceOnUse" cx="500" cy="300" r="520"><stop offset=".35" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
        <mask id="hf-mask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="960"><rect x="-200" y="-200" width="1400" height="960" fill="url(#hf-fade)" /></mask>
        <clipPath id="hf-array"><path d={array} /></clipPath>
      </defs>

      <g className="hh-grid" mask="url(#hf-mask)">
        {Array.from({ length: 29 }, (_, i) => i - 9).map((v) => <path key={v} d={`${line([v, -9, 0], [v, 19, 0])}${line([-9, v, 0], [19, v, 0])}`} />)}
      </g>

      <Step at={4.2} kind="rise"><Tree x={-2.6} y={1} s={1} dark /><Tree x={4.6} y={-3.2} s={0.9} /><Tree x={10.5} y={-2.8} s={1} dark /></Step>

      {/* plattegrond, met warmte die zich over de vloer verspreidt */}
      <Step at={0.2} kind="fade">
        <ellipse cx="502" cy="336" rx="350" ry="150" fill="url(#hf-shadow)" />
        <path d={top(0, 0, 0, W, D)} fill="#5cb50c" opacity=".13" />
      </Step>
      {rooms.map((d, i) => <Draw key={d} d={d} at={0.2 + i * 0.3} className="hh-plan" />)}
      <Step at={3.4} kind="fade"><path d={top(0, 0, 0, W, D)} fill="url(#hf-warm)" className="hh-breathe" /></Step>

      {/* leidingen, radiatoren en boiler */}
      {pipes.map((d, i) => <Draw key={d} d={d} at={2.1 + i * 0.35} className="hh-pipe" />)}
      {floors.map((d, i) => <Draw key={d} d={d} at={2.9 + i * 0.3} className="hh-floor" />)}
      {/* warmte stroomt van de warmtepomp naar vloer, radiatoren en boiler */}
      {pipes.map((d) => <Flow key={d} d={d} at={8.8} className="hh-heat" />)}
      {floors.map((d) => <Flow key={d} d={d} at={9.4} className="hh-heat hh-slow" />)}
      <Step at={3.1} kind="pop"><Radiator d={side(0.2, 2.4, 0.2, 2, 0.9)} ribs={[2.7, 3, 3.3, 3.6, 3.9, 4.2].map((y) => line([0.2, y, 0.25], [0.2, y, 1.05])).join("")} /></Step>
      <Step at={2.9} kind="pop"><Radiator d={front(0.2, 4.6, 0.2, 1.7, 0.9)} ribs={[4.9, 5.2, 5.5, 5.8, 6.1].map((x) => line([x, 0.2, 0.25], [x, 0.2, 1.05])).join("")} /></Step>
      <Step at={3.3} kind="pop"><Radiator d={front(0.2, 7.7, 0.2, 1.7, 0.9)} ribs={[8, 8.3, 8.6, 8.9, 9.2].map((x) => line([x, 0.2, 0.25], [x, 0.2, 1.05])).join("")} /></Step>
      <Step at={2.7} kind="pop">
        <g transform={`translate(${pt([9, 5, 0])})`}>
          <path d="M-15-62V-3A15 6 0 0 0 15-3V-62Z" fill="url(#hf-unit)" /><ellipse cy="-62" rx="15" ry="6" fill="#fff" /><path d="M-15-24A15 6 0 0 0 15-24" fill="none" stroke="#ff8a47" strokeWidth="2.5" />
        </g>
      </Step>

      {/* achterkant */}
      <Step at={4} kind="rise">
        <path d={side(0, 0, 0, D, H)} fill="#fcdfb4" opacity=".12" /><path d={front(0, 0, 0, W, H)} fill="#fcdfb4" opacity=".08" />
      </Step>

      {/* gevels: licht gepleisterd aan de voorkant, glas aan de kopse kant */}
      <Step at={4.4} kind="rise">
        <path d={area([0, 0, H], [W, 0, H], [W, 3.5, RIDGE], [0, 3.5, RIDGE])} fill="#7d3417" />
        <path d={front(D, 0, 0, W, H)} fill="url(#hf-wall)" />
        <path d={front(D, 4.6, 0, 0.95, 1.9)} fill="#a8643c" /><path d={[4.79, 4.98, 5.17, 5.36].map((x) => line([x, D, 0], [x, D, 1.9])).join("")} stroke="#8a4a26" strokeWidth="1" /><path d={line([5.42, D, 0.75], [5.42, D, 1.2])} stroke="#fff5e3" strokeWidth="2" strokeLinecap="round" />
        {windows.map(([x, z, w, h]) => <path key={`${x}-${z}`} d={front(D, x, z, w, h)} fill="#1d5c5c" fillOpacity=".72" />)}
        <path d={gable} fill="url(#hf-glass)" />
      </Step>
      {/* het licht gaat aan */}
      <Step at={8.4} kind="fade">
        {windows.map(([x, z, w, h]) => <path key={`${x}-${z}`} d={front(D, x, z, w, h)} fill="url(#hf-light)" />)}
        <path d={gable} fill="url(#hf-light)" opacity=".16" />
      </Step>
      <Step at={4.4} kind="rise">
        <path
          className="hh-edge"
          d={windows.map(([x, z, w, h, n]) => front(D, x, z, w, h) + Array.from({ length: n - 1 }, (_, i) => line([x + (w * (i + 1)) / n, D, z], [x + (w * (i + 1)) / n, D, z + h])).join("")).join("")
            + front(D, 0, 0, W, H) + gable}
        />
      </Step>

      {/* dak met staande naden */}
      <Step at={5} kind="drop">
        <path d={area(roof(-0.12, 0), roof(W + 0.12, 0), roof(W + 0.12, 1.03), roof(-0.12, 1.03))} fill="url(#hf-roof)" />
        <path d={Array.from({ length: 19 }, (_, i) => line(roof(0.5 + i * 0.5, 0), roof(0.5 + i * 0.5, 1.03))).join("")} stroke="#8f3a1b" strokeOpacity=".35" strokeWidth="1" />
        <path d={line(roof(-0.12, 1.03), roof(W + 0.12, 1.03), roof(W + 0.12, 0), [W + 0.12, 0, H])} stroke="#fff5e3" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
        <path d={line(roof(-0.12, 0), roof(W + 0.12, 0))} stroke="#ffc3a1" strokeWidth="1.5" />
      </Step>

      {/* zonnepanelen, met een lichtstreep als ze liggen */}
      {[0, 1].flatMap((row) => [0, 1, 2, 3, 4, 5].map((col) => {
        const p = panel(col, row);
        return (
          <Step key={`${row}${col}`} at={5.8 + (row + col) * 0.1} kind="pop">
            <path d={p.face} fill="url(#hf-panel)" stroke="#8fc4b8" strokeWidth="1" strokeLinejoin="round" /><path d={p.cells} stroke="#8fc4b8" strokeOpacity=".28" strokeWidth=".75" />
          </Step>
        );
      }))}
      <g clipPath="url(#hf-array)"><path d="M300 0H350L290 420H240Z" fill="#fff" className="hh-glint" style={at(7)} /></g>

      {/* batterij naast de glazen gevel, met een laadniveau dat oploopt */}
      <Step at={6.4} kind="pop">
        <path d={top(9.95, 2.7, 0, 0.75, 1.5)} fill="#021503" opacity=".45" />
        <path d={side(10.4, 2.8, 0.08, 1.2, 1.8)} fill="url(#hf-unit)" /><path d={front(4, 10.05, 0.08, 0.35, 1.8)} fill="#dcc7a2" /><path d={top(10.05, 2.8, 1.88, 0.35, 1.2)} fill="#fff" />
        <path d={side(10.4, 3.08, 0.36, 0.64, 1.24)} fill="#0c2f33" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={side(10.4, 3.16, 0.44 + i * 0.28, 0.48, 0.2)} fill="#8ed43f" className="hh-charge" style={at(7.8 + i * 0.5)} />)}
      </Step>

      {/* stroom van het dak naar de batterij en door naar de warmtepomp */}
      <Draw d={solarToBattery} at={6.6} className="hh-wire" /><Draw d={batteryToPump} at={7.4} className="hh-wire" />
      <Flow d={solarToBattery} at={7.7} className="hh-power" /><Flow d={batteryToPump} at={8.2} className="hh-power" />

      {/* warmtepomp */}
      <Step at={1.3} kind="drop">
        <path d={top(6.8, 7.6, 0, 2.7, 1.3)} fill="#021503" opacity=".45" />
        <path d={front(8.5, 7, 0.1, 2.2, 1.45)} fill="url(#hf-unit)" /><path d={side(9.2, 7.8, 0.1, 0.7, 1.45)} fill="#dcc7a2" /><path d={top(7, 7.8, 1.55, 2.2, 0.7)} fill="#fff" />
        <path d={[0.35, 0.55, 0.75, 0.95, 1.15].map((z) => line([8.55, 8.5, z], [9.02, 8.5, z])).join("")} stroke="#c9b48e" strokeWidth="1.25" strokeLinecap="round" />
        <g transform={`matrix(${0.9 * S} ${0.4 * S} 0 ${-0.85 * S} ${pt([7.75, 8.5, 0.82])})`}>
          <Fan style={{ animationDuration: "1.6s", animationDelay: "1.7s", animationIterationCount: "infinite" }} />
          <g fill="none" stroke="#fffcf7" strokeOpacity=".5" strokeWidth=".022"><circle r=".6" /><circle r=".46" /><circle r=".32" /><circle r=".18" /></g>
        </g>
        <path d={line([8.62, 8.5, 1.36], [8.95, 8.5, 1.36])} stroke="#5cb50c" strokeWidth="3" strokeLinecap="round" />
      </Step>

      <Step at={4.9} kind="rise"><Shrub x={0.9} y={7.9} s={1} /><Shrub x={2.1} y={8} s={0.75} /><Shrub x={3.6} y={7.9} s={0.9} /><Shrub x={11.2} y={0.9} s={0.9} /></Step>

      <Label x={196} y={462} w={122} to={[350, 402, 424]} start={1.9}>Heat pump</Label>
      <Label x={-10} y={310} w={200} to={[200, 304, 293]} start={3.5}>Warm floors, radiators</Label>
      <Label x={740} y={36} w={124} to={[700, 574, 208]} start={7.2}>Solar panels</Label>
      <Label x={776} y={432} w={90} to={[752, 699, 388]} start={7}>Battery</Label>
    </>
  );
}
