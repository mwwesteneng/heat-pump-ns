// Tekent de eigen illustraties van de site en bewaart ze als WebP in public/images/illustrations.
// Gebruik: node scripts/illustrations.mjs [naam van de scène of map]
// Elke scène wordt twee keer getekend: in schaduwkleuren en, binnen een schuin vlak, in zonlicht.
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const INK = "#0c2f33";
const SHADE = {
  brick: "#2f6b5f", brickAlt: "#397a6b", mortar: "#205049", wall: "#0f6b69", wallAlt: "#0c5b5b", floor: "#1f7b7a", floorLine: "#145c5d",
  pave: "#3c9896", paveLine: "#23706f", frame: "#86c8bd", glass: "#17666c", glassAlt: "#22797e", leaf: ["#123f38", "#1a5145", "#0e3631", "#236050"],
  grass: "#1f6350", grassAlt: "#184f43", unit: "#a9d3c6", unitSide: "#79b3a8", grille: "#103c41", ring: "#5fa39d", soft: "#cf5a24", softAlt: "#b24818",
  soft2: "#5aa39a", soft2Alt: "#468d86", wood: "#8a4a26", pot: "#2b8583", cream: "#a8d2c0", roof: "#1d5357", roofLine: "#123f43", door: "#0e5558", metal: "#7fb9b0",
};
const LIGHT = {
  brick: "#f2692b", brickAlt: "#ff8440", mortar: "#cb4a1c", wall: "#a6d2c1", wallAlt: "#93c4b3", floor: "#ff9a35", floorLine: "#d96f1f",
  pave: "#ffb35c", paveLine: "#dd8636", frame: "#fff3d4", glass: "#ffbf40", glassAlt: "#ffd270", leaf: ["#b7bd38", "#8fa634", "#d9c843", "#6f9438"],
  grass: "#a9b53a", grassAlt: "#8ea234", unit: "#fdf7e6", unitSide: "#d9e6d5", grille: "#1c4b50", ring: "#7fb0a8", soft: "#ff9a28", softAlt: "#f27a1c",
  soft2: "#cfe3cf", soft2Alt: "#b2d2bf", wood: "#c96a2c", pot: "#fdf0d0", cream: "#fff3d6", roof: "#d9502a", roofLine: "#ab3718", door: "#1fa3a3", metal: "#f3ead0",
};
const SKY = "#53c3c4", SKY2 = "#7fd6d0", CREAM = "#fff3d6";
let SUN = "#ffbf40", CAP = ["#ccf822", "#a9cf14"];

// Green 1: fris daglicht met koele schaduwen, lichte baksteen, zonnig geel textiel en helder groene planten.
const GREEN = {
  sun: "#ffe08a", cap: ["#5cb50c", "#469108"],
  shade: {
    brick: "#94655c", brickAlt: "#a07168", mortar: "#7a5049", wall: "#7f9a98", wallAlt: "#738e8c", floor: "#8f8d80", floorLine: "#737265",
    pave: "#a3aba4", paveLine: "#848d87", frame: "#d5e0db", glass: "#5f8a96", glassAlt: "#719ca7", leaf: ["#2c6337", "#387544", "#24552f", "#458550"],
    grass: "#4f8a4c", grassAlt: "#447b42", unit: "#d3dedb", unitSide: "#a5b6b3", grille: "#23383a", ring: "#809a98", soft: "#c79f3c", softAlt: "#b38d2e",
    soft2: "#a5b8b4", soft2Alt: "#8fa4a0", wood: "#8a6650", pot: "#9fb4b2", cream: "#d5e0db", roof: "#5f5a63", roofLine: "#45414a", door: "#1d4a26", metal: "#a9bab7",
  },
  light: {
    brick: "#e79a7c", brickAlt: "#efab90", mortar: "#cb7d60", wall: "#fbf8ef", wallAlt: "#f0ecdf", floor: "#f0dfc0", floorLine: "#d4c09b",
    pave: "#f4f0e4", paveLine: "#d3cdbb", frame: "#ffffff", glass: "#cdeaf2", glassAlt: "#e8f7fa", leaf: ["#76bb45", "#559c35", "#a2d466", "#3f8233"],
    grass: "#a3d268", grassAlt: "#8abd50", unit: "#ffffff", unitSide: "#e3e9e6", grille: "#2b4244", ring: "#9db0ae", soft: "#ffd45c", softAlt: "#f2c343",
    soft2: "#f2f4ee", soft2Alt: "#d9dfd6", wood: "#c4966c", pot: "#ffffff", cream: "#fffdf6", roof: "#98716c", roofLine: "#74524e", door: "#2f7330", metal: "#eef3f1",
  },
  swap: {
    "#0c2f33": "#17302c", "#53c3c4": "#b5e0ec", "#7fd6d0": "#d8eff4", "#fff3d6": "#fffdf6", "#f3f5e6": "#ffffff", "#ffd98a": "#ffeeb8", "#ccf822": "#7cc242", "#ff9a28": "#ffd45c", "#ff8a2b": "#ffd45c",
    "#ffd25a": "#ffe08a", "#e2521c": "#e2694a", "#e8743a": "#e2937a", "#d9582a": "#dd8a6e", "#3f8f63": "#7ab866", "#2f7d63": "#62a558", "#0f4f5a": "#2d5570", "#45a9b0": "#8dc3cf", "#3c9896": "#8fa6a4", "#2b8f94": "#6f9aa0",
    "#1d7f86": "#547f88", "#14585d": "#3d6068", "#d8ebe4": "#f2f7f5", "#b9dcd6": "#d4e4e6", "#8ec3be": "#adc7ca",
    "#e9f3ea": "#f8fbfa", "#c4e0da": "#dde9ea", "#fff6e2": "#ffffff", "#a4cfc9": "#bcd3d5",
  },
};
const vary = (base, t) => ({ ...base, ...t, shade: { ...base.shade, ...t.shade }, light: { ...base.light, ...t.light }, swap: { ...base.swap, ...t.swap } });

// Kleurversies: map in public/images -> aanpassingen op de kleuren hierboven.
// swap vervangt vaste kleuren in de scènes zelf (lijnen, lucht, sneeuw, bloemen).
const THEMES = {
  illustrations: {},
  "illustrations-lime": {
    sun: "#ccf822", cap: ["#fa632d", "#d94a18"],
    shade: { soft: "#86a51c", softAlt: "#6d8a17", leaf: ["#123f38", "#1a5145", "#0e3631", "#2b6d4c"], wood: "#6f4a30" },
    light: { soft: "#ccf822", softAlt: "#aedb12", glass: "#d9fb55", glassAlt: "#ecffa0", leaf: ["#b9e61c", "#86c02b", "#d6f94a", "#5da042"], grass: "#b4e01e", grassAlt: "#8fbd1a",
      floor: "#ecdcae", floorLine: "#c9b57f", pave: "#f1e5bf", paveLine: "#cdbd8c", wood: "#b9743c" },
  },
  "illustrations-green": GREEN,
  // Green 2: koraal textiel. Green 3: mint. Green 4: hemelsblauw. Green 5: meer groen, met warm crème en geel.
  "illustrations-green-2": vary(GREEN, {
    shade: { wall: "#9a8f98", wallAlt: "#8d828b", soft: "#b85a45", softAlt: "#a34c39", brick: "#a08674", brickAlt: "#ab927f", mortar: "#857061" },
    light: { wall: "#fff5ee", wallAlt: "#f8e8de", soft: "#ff8a6b", softAlt: "#f27656", brick: "#f3cfae", brickAlt: "#f7dabf", mortar: "#d8ae8a", roof: "#c97562", roofLine: "#a05646" },
    swap: { "#ff9a28": "#ff8a6b", "#ff8a2b": "#ff8a6b", "#d9582a": "#f0b89a", "#e8743a": "#d8846c" },
  }),
  "illustrations-green-3": vary(GREEN, {
    shade: { wall: "#6f9484", wallAlt: "#648878", soft: "#5a9a7c", softAlt: "#4c896c" },
    light: { wall: "#f1f8ef", wallAlt: "#e2eee0", soft: "#9fd8b8", softAlt: "#87c8a4", door: "#2f6b45" },
    swap: { "#ff9a28": "#9fd8b8", "#ff8a2b": "#9fd8b8" },
  }),
  "illustrations-green-4": vary(GREEN, {
    shade: { wall: "#7295a8", wallAlt: "#66899c", soft: "#4a8aa8", softAlt: "#3d7a97" },
    light: { wall: "#f5fafc", wallAlt: "#e5f0f5", soft: "#8fcde6", softAlt: "#74badb", floor: "#f2e6cf", door: "#2c6f8c" },
    swap: { "#ff9a28": "#8fcde6", "#ff8a2b": "#8fcde6" },
  }),
  "illustrations-green-5": vary(GREEN, {
    shade: { wall: "#4f8a4a", wallAlt: "#457d41", soft: "#3f8a22", softAlt: "#35781b", floor: "#a08a62", floorLine: "#82704d", brick: "#a5705a", brickAlt: "#b07c66", mortar: "#88594a", roof: "#6d5348", roofLine: "#503b32", pot: "#c79f3c", door: "#1c5a1e" },
    light: { wall: "#fdf5dc", wallAlt: "#f5eac8", soft: "#7cc242", softAlt: "#69ae32", floor: "#f3d9a4", floorLine: "#d6b87c", brick: "#efa680", brickAlt: "#f5b896", mortar: "#d38862", roof: "#b87860", roofLine: "#8f5743", pot: "#ffd45c", door: "#2f7d1a", cream: "#fff9e6" },
    swap: { "#ff9a28": "#ffd45c", "#ff8a2b": "#ffd45c", "#d9582a": "#e8946e", "#0f4f5a": "#24583a", "#45a9b0": "#8ec98a" },
  }),
  // Green 6: petrol en oranje zoals bij Ample (de basiskleuren), met groen textiel, deuren en planten.
  "illustrations-green-6": {
    cap: ["#5cb50c", "#469108"],
    shade: { soft: "#3f8a22", softAlt: "#35781b", door: "#0f4d15", leaf: ["#123f38", "#1c5a35", "#0e3631", "#2b6d38"] },
    light: { soft: "#7cc242", softAlt: "#69ae32", door: "#2f7d1a", leaf: ["#8cc93f", "#5fa52c", "#b9c93e", "#4a8a2c"], grass: "#9cc441", grassAlt: "#82ab30" },
    swap: { "#ccf822": "#7cc242" },
  },
  // RUS Blue: navy, staal en cyaan uit het brandbook.
  "illustrations-blue": {
    sun: "#d3f8ff", cap: ["#00b8de", "#0095b8"],
    shade: {
      brick: "#1d3a5c", brickAlt: "#25466c", mortar: "#122a47", wall: "#1a3a5e", wallAlt: "#16324f", floor: "#2a4a6e", floorLine: "#1a3554",
      pave: "#4b6b8c", paveLine: "#34536f", frame: "#9fb6cb", glass: "#17406a", glassAlt: "#205483", leaf: ["#0f2a45", "#17395a", "#0b2038", "#1e4a6b"],
      grass: "#1b4463", grassAlt: "#143651", unit: "#b4c6d6", unitSide: "#8299b0", grille: "#10233d", ring: "#5f84a5", soft: "#007fa3", softAlt: "#006c8a",
      soft2: "#5b7c9b", soft2Alt: "#496a89", wood: "#3a4a60", pot: "#34536f", cream: "#b9cad9", roof: "#17304f", roofLine: "#0d2038", door: "#0f4f70", metal: "#8ba3ba",
    },
    light: {
      brick: "#7fa6c4", brickAlt: "#93b7d1", mortar: "#5f87a6", wall: "#d5e1ea", wallAlt: "#c4d3df", floor: "#b9cbd9", floorLine: "#8fa8bb",
      pave: "#dbe4ec", paveLine: "#a9bbca", frame: "#ffffff", glass: "#a6ebfa", glassAlt: "#d8f7fd", leaf: ["#2ea9bf", "#1f8aa5", "#6ccfdd", "#17708f"],
      grass: "#5fb6c4", grassAlt: "#459fb0", unit: "#ffffff", unitSide: "#dfe7ee", grille: "#25282d", ring: "#7f95aa", soft: "#00b8de", softAlt: "#00a0c4",
      soft2: "#e6eaee", soft2Alt: "#c9d4de", wood: "#7d8fa3", pot: "#f3f6f9", cream: "#f6f9fb", roof: "#3d5f85", roofLine: "#2a4768", door: "#00b8de", metal: "#edf2f6",
    },
    swap: {
      "#0c2f33": "#0b1b33", "#53c3c4": "#9fdcee", "#7fd6d0": "#d3f1f9", "#fff3d6": "#ffffff", "#f3f5e6": "#f5f9fc", "#ffd98a": "#ffffff",
      "#ccf822": "#00b8de", "#ff9a28": "#00b8de", "#ff8a2b": "#00b8de", "#ffd25a": "#ffffff", "#e2521c": "#006c8a", "#e8743a": "#4f739a", "#d9582a": "#5f87ab",
      "#3f8f63": "#3f8ba6", "#2f7d63": "#2f7896", "#0f4f5a": "#0b2a4f", "#45a9b0": "#4f86b5", "#3c9896": "#5d7891", "#2b8f94": "#2a5f8a",
      "#1d7f86": "#1b4a73", "#14585d": "#12335a", "#d8ebe4": "#dfeaf3", "#b9dcd6": "#b9cfe0", "#8ec3be": "#8fb0c8",
      "#e9f3ea": "#eef4f9", "#c4e0da": "#c5d8e6", "#fff6e2": "#ffffff", "#a4cfc9": "#a3bfd3",
    },
  },
};

let uid = 0;
const rng = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const n = (v) => Math.round(v * 10) / 10;
const st = (w = 3, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, f = "none", w = 3, c = INK, x = "") => `<path d="${d}" fill="${f}" ${w ? st(w, c) : ""} ${x}/>`;
const R = (x, y, w, h, f, s = 3, r = 0, c = INK) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" ${s ? st(s, c) : ""}/>`;
const C = (x, y, r, f = "none", w = 3, c = INK) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" ${w ? st(w, c) : ""}/>`;
const E = (x, y, rx, ry, f, w = 3, c = INK) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" ${w ? st(w, c) : ""}/>`;
const poly = (pts) => "M" + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join("L") + "Z";
const shadow = (d, o = 0.35) => P(d, INK, 0, INK, `opacity="${o}"`);
const clip = (d, inner) => { const id = `c${uid++}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const lit = (scene, d) => scene(SHADE) + clip(d, scene(LIGHT));

function bricks(x, y, w, h, p, seed = 3, bw = 74, bh = 27) {
  const r = rng(seed); let s = R(x, y, w, h, p.brick, 0), lines = "";
  for (let j = 0; j * bh < h; j++) {
    const yy = y + j * bh; lines += `M${x} ${yy}h${w}`;
    for (let i = -1; i * bw < w; i++) {
      const xx = x + i * bw + (j % 2 ? bw / 2 : 0);
      if (r() < 0.17) s += R(xx, yy, bw, bh, p.brickAlt, 0);
      if (xx > x && r() > 0.06) lines += `M${n(xx)} ${yy}v${bh}`;
    }
  }
  return clip(box(x, y, w, h), s + P(lines, "none", 2.2, p.mortar));
}
function leaves(cx, cy, rx, ry, count, size, p, seed = 5, base = true) {
  const r = rng(seed); let s = "";
  if (base) for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.72; s += E(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, rx * 0.36, ry * 0.36, p.leaf[2 * (p === SHADE)] , 0); }
  for (let i = 0; i < count; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, z = size * (0.65 + r() * 0.7), rot = r() * 360, c = p.leaf[Math.floor(r() * 4)];
    s += `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(z) / 10})"><path d="M0 0C3-6 10-7 15 0C10 6 3 5 0 0Z" fill="${c}" stroke="${INK}" stroke-width=".7"/><path d="M0 0L11 0" stroke="${INK}" stroke-width=".45"/></g>`;
  }
  return s;
}
function flowers(cx, cy, rx, ry, count, size, color, seed) {
  const r = rng(seed); let s = "";
  for (let i = 0; i < count; i++) { const a = r() * 6.28, d = Math.sqrt(r()); s += C(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, size * (0.6 + r() * 0.6), color, 1.6); }
  return s;
}
function blades(x, y, h, count, p, seed = 9, spread = 1) {
  const r = rng(seed); let s = "";
  for (let i = 0; i < count; i++) {
    const t = (i / (count - 1) - 0.5) * 2 * spread, hh = h * (0.65 + r() * 0.4), ex = x + t * h * 0.75, ey = y - hh * (1 - Math.abs(t) * 0.35), w = h * 0.055, mx = x + t * h * 0.2;
    s += P(`M${n(x - w)} ${y}Q${n(mx - w * 2)} ${n(y - hh * 0.7)} ${n(ex)} ${n(ey)}Q${n(mx + w * 2)} ${n(y - hh * 0.5)} ${n(x + w)} ${y}Z`, p.leaf[i % 4], 2);
  }
  return s;
}
const pot = (x, y, w, h, p) => P(`M${x - w / 2} ${y - h}h${w}l${-w * 0.12} ${h}h${-w * 0.76}Z`, p.pot) + R(x - w * 0.55, y - h, w * 1.1, h * 0.16, p.pot);
function win(x, y, w, h, p, { cols = 2, rows = 2, glass, sill = true } = {}) {
  const f = 16, g = glass ?? p.glass; let s = R(x, y, w, h, p.frame) + R(x + f, y + f, w - 2 * f, h - 2 * f, g);
  s += clip(box(x + f, y + f, w - 2 * f, h - 2 * f), P(`M${x} ${y + h * 0.7}L${x + w * 0.75} ${y}h${w * 0.18}L${x} ${y + h * 0.9}Z`, glass ? "#fff3d6" : p.glassAlt, 0, INK, `opacity="${glass ? 0.25 : 1}"`));
  for (let i = 1; i < cols; i++) s += R(x + (w * i) / cols - 6, y + f, 12, h - 2 * f, p.frame, 2);
  for (let i = 1; i < rows; i++) s += R(x + f, y + (h * i) / rows - 6, w - 2 * f, 12, p.frame, 2);
  return s + (sill ? R(x - 18, y + h, w + 36, 20, p.frame) : "");
}
function pump(x, y, w, p, fans = 1) {
  const h = w * (fans === 2 ? 1.12 : 0.66), d = w * 0.13, r = fans === 2 ? h * 0.2 : h * 0.37, cx = x + w * (fans === 2 ? 0.42 : 0.35); let s = "";
  s += R(x + w * 0.08, y + h, w * 0.14, w * 0.06, p.grille) + R(x + w * 0.78, y + h, w * 0.14, w * 0.06, p.grille);
  s += P(poly([[x + w, y], [x + w + d, y - d * 0.55], [x + w + d, y + h - d * 0.55], [x + w, y + h]]), p.unitSide);
  for (let i = 1; i < 9; i++) s += P(`M${n(x + w + d * 0.25)} ${n(y + h * (0.12 + i * 0.085))}l${n(d * 0.5)} ${n(-d * 0.28)}`, "none", 3);
  s += P(poly([[x, y], [x + d, y - d * 0.55], [x + w + d, y - d * 0.55], [x + w, y]]), p.cream) + R(x, y, w, h, p.unit, 4, 8);
  for (let k = 0; k < fans; k++) {
    const cy = fans === 2 ? y + h * (0.27 + k * 0.46) : y + h * 0.5;
    s += C(cx, cy, r, p.grille, 4);
    for (let a = 0; a < 5; a++) s += `<path transform="rotate(${a * 72} ${n(cx)} ${n(cy)})" d="M${n(cx)} ${n(cy)}q${n(r * 0.6)} ${n(-r * 0.35)} ${n(r * 0.35)} ${n(-r * 0.85)}q${n(-r * 0.5)} ${n(r * 0.1)} ${n(-r * 0.35)} ${n(r * 0.85)}Z" fill="${p.ring}" opacity=".5"/>`;
    for (let i = 1; i < 7; i++) s += C(cx, cy, (r * i) / 7, "none", 2.5, p.ring);
    s += P(`M${n(cx - r)} ${n(cy)}h${n(2 * r)}M${n(cx)} ${n(cy - r)}v${n(2 * r)}`, "none", 2.5, p.ring) + C(cx, cy, r * 0.13, p.unit);
  }
  s += P(`M${n(x + w * 0.76)} ${y}v${n(h)}`, "none", 2.5);
  const lx = x + w * 0.88, ly = y + h * 0.16, q = w * 0.035;
  return s + C(lx, ly, q * 1.3, "#ccf822", 2) + P(`M${n(lx - q * 0.7)} ${n(ly)}q${n(q * 0.35)} ${n(-q * 0.5)} ${n(q * 0.7)} 0t${n(q * 0.7)} 0`, "none", 2.5);
}
function paving(y0, H, W, vx, p, f = "pave") {
  let s = R(0, y0, W, H - y0, p[f], 3), l = "", h = H - y0;
  for (const t of [0.14, 0.34, 0.62]) l += `M0 ${n(y0 + h * t)}H${W}`;
  for (let i = -12; i <= 12; i++) l += `M${n(vx + i * 90)} ${y0}L${n(vx + i * 330)} ${H}`;
  return s + P(l, "none", 2.5, p[f + "Line"]);
}
const boards = (y0, H, W, vx, p) => { let l = ""; for (let i = -16; i <= 16; i++) l += `M${vx + i * 75} ${y0}L${vx + i * 250} ${H}`; return R(0, y0, W, H - y0, p.floor) + P(l, "none", 2.5, p.floorLine); };
function radiator(x, y, w, h, p, k = 12) {
  let s = ""; const c = w / k;
  s += R(x + c * 0.4, y + h, 18, 34, p.unitSide) + R(x + w - c * 0.4 - 18, y + h, 18, 34, p.unitSide);
  for (let i = 0; i < k; i++) s += R(x + i * c, y, c - 5, h, p.unit, 3, 14) + P(`M${n(x + i * c + c * 0.62)} ${y + 22}v${h - 44}`, "none", 5, p.unitSide);
  return s + P(`M${x + w} ${y + h - 30}h34v64`, "none", 9) + P(`M${x + w} ${y + h - 30}h34v64`, "none", 5, p.unit) + R(x + w + 14, y + h - 62, 40, 32, p.soft, 3, 8);
}
function sofa(x, y, w, h, p, a = "soft", seats = 2) {
  const c = p[a], d = p[a + "Alt"]; let s = shadow(box(x - 10, y + h, w + 50, 24), 0.3);
  for (const lx of [x + 40, x + w - 64]) s += P(`M${lx} ${y + h - 6}h24l-6 50h-12Z`, p.wood);
  s += P(`M${x + 40} ${y + h * 0.6}V${y + 34}q0-34 34-34H${x + w - 74}q34 0 34 34V${y + h * 0.6}Z`, d);
  const sw = (w - 130) / seats;
  for (let i = 0; i < seats; i++) s += R(x + 65 + i * sw, y + 26, sw - 6, h * 0.5, c, 3, 22);
  for (let i = 0; i < seats; i++) s += R(x + 65 + i * sw, y + h * 0.5, sw - 2, h * 0.24, c, 3, 14);
  s += R(x + 40, y + h * 0.72, w - 80, h * 0.26, d, 3, 6);
  for (const ax of [x, x + w - 80]) s += P(`M${ax} ${y + h - 4}V${y + h * 0.42}q0-36 40-36t40 36V${y + h - 4}Z`, c);
  return s;
}
function picture(x, y, w, h, p) {
  return shadow(box(x + 12, y + 14, w, h), 0.25) + R(x, y, w, h, p.soft) + R(x + 14, y + 14, w - 28, h - 28, p.cream) +
    clip(box(x + 34, y + 34, w - 68, h - 68), R(x + 34, y + 34, w - 68, h - 68, p.soft2, 0) + C(x + w * 0.62, y + h * 0.42, w * 0.13, p.glass, 0) + P(`M${x} ${y + h * 0.75}Q${x + w * 0.3} ${y + h * 0.45} ${x + w * 0.6} ${y + h * 0.68}T${x + w} ${y + h * 0.6}V${y + h}H${x}Z`, p.leaf[1], 0)) + R(x + 34, y + 34, w - 68, h - 68, "none", 2);
}
const lamp = (x, y, h, p) => P(`M${x} ${y}V${y - h}`, "none", 9) + E(x, y, 62, 13, p.grille) + P(`M${x - 48} ${y - h - 95}h96l42 125h-180Z`, p.glass);
function gardenView(x, y, w, h, seed = 21, snow = false) {
  const g = snow ? { ...SHADE, leaf: ["#e9f3ea", "#c4e0da", "#fff6e2", "#a4cfc9"] } : LIGHT;
  return clip(box(x, y, w, h), R(x, y, w, h, snow ? "#2b8f94" : SKY, 0) + E(x + w * 0.7, y + h * 0.22, w * 0.3, h * 0.05, SKY2, 0) +
    P(`M${x} ${y + h * 0.62}Q${x + w * 0.4} ${y + h * 0.48} ${x + w} ${y + h * 0.6}V${y + h}H${x}Z`, snow ? "#d8ebe4" : "#3f8f63", 3) + leaves(x + w * 0.18, y + h * 0.6, w * 0.26, h * 0.24, 60, 20, SHADE, seed) + leaves(x + w * 0.85, y + h * 0.66, w * 0.24, h * 0.18, 50, 18, g, seed + 3) + R(x, y + h * 0.86, w, h * 0.2, snow ? CREAM : LIGHT.grass, 3));
}
function panels(x, y, cols, rows, cw, ch, skew, c = "#0f4f5a") {
  let s = "";
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = x + i * cw - j * skew, b = y + j * ch, q = [[a, b], [a + cw - 8, b], [a + cw - 8 - skew, b + ch - 8], [a - skew, b + ch - 8]];
    s += P(poly(q), c); let l = "";
    for (let k = 1; k < 4; k++) l += `M${n(a + ((cw - 8) * k) / 4)} ${b}l${-skew} ${ch - 8}`;
    for (let k = 1; k < 5; k++) l += `M${n(a - (skew * k) / 5)} ${n(b + ((ch - 8) * k) / 5)}h${cw - 8}`;
    s += P(l, "none", 1.8, "#45a9b0") + P(poly([[a + cw * 0.5, b], [a + cw * 0.72, b], [a + cw * 0.3 - skew, b + ch - 8], [a + cw * 0.08 - skew, b + ch - 8]]), "#7fd6d0", 0, INK, 'opacity=".28"');
  }
  return s;
}
function chimney(x, y, w, h, p) { return bricks(x, y, w, h, p, 7, 44, 20) + R(x, y, w, h, "none") + R(x - 10, y - 18, w + 20, 20, p.cream) + [0.25, 0.72].map((t) => P(`M${n(x + w * t - 14)} ${y - 18}l5-46h18l5 46Z`, p.soft)).join(""); }

const W = 1600, H = 1200;
const scenes = {
  "hero-gezin-woonkamer": { w: 2400, h: 1500, draw() {
    // Het midden blijft leeg en donker: daar staat de titel van de homepage.
    const s = (p) => R(0, 0, 2400, 1130, p.wall, 0) + R(0, 1060, 2400, 70, p.frame) + boards(1130, 1500, 2400, 1250, p) +
      R(90, 150, 440, 920, p.frame) + gardenView(120, 180, 380, 860) + R(301, 180, 18, 860, p.frame) + R(120, 580, 380, 18, p.frame) +
      P("M0 104H640", "none", 14) + C(648, 104, 15, p.soft) + P("M-10 110h130q-20 420 0 960H-10Z", p.soft) + P("M40 114q-10 500 4 950M84 114q-12 500 4 950", "none", 2.5) + P("M450 110h150q24 500 4 960H440q24-500 10-960Z", p.soft) + P("M490 114q14 500 0 950M530 114q12 500 4 950M568 114q10 500 5 950", "none", 2.5) +
      picture(1930, 230, 230, 290, p) + picture(2200, 280, 150, 190, p) + lamp(1800, 1180, 420, p) + E(1500, 1360, 760, 100, p.soft2) + E(1500, 1360, 690, 82, p.soft2Alt, 2) + sofa(1850, 800, 640, 390, p) + R(1960, 870, 125, 125, p.cream, 3, 20) +
      pot(620, 1260, 130, 140, p) + blades(620, 1130, 330, 13, p, 4) +
      // slapende hond op het kleed
      P("M1230 1360q-10-110 130-120q150-10 170 80q6 60-40 60h-220q-34 0-40-20Z", p.cream) + P("M1250 1375q-70 6-86-34q-4-54 60-62q58-4 72 40q6 50-46 56Z", p.cream) + P("M1222 1282q34-10 46 22q6 40-14 52q-30-20-32-74Z", p.wood) + C(1172, 1338, 9, INK, 0) + P("M1200 1326q9 8 18 0", "none", 4) + P("M1520 1350q60 20 76-26", "none", 22) + P("M1520 1350q60 20 76-26", "none", 15, p.cream);
    return lit(s, "M0 1500V0H700L440 1060L1500 1500Z M2130 0H2400V760L2060 1500H1620Z");
  } },
  rijtjeshuizen: { draw() {
    let bg = R(0, 0, W, H, SKY, 0) + E(1250, 150, 260, 34, SKY2, 0) + E(1080, 190, 200, 24, SKY2, 0) + E(230, 120, 230, 28, SKY2, 0);
    const doors = ["door", "soft", "wood"];
    const s = (p) => { let o = ""; for (let i = 0; i < 3; i++) { const x = i * 560 - 40;
      o += chimney(x + 500, 150, 90, 190, p) + P(poly([[x, 420], [x + 60, 270], [x + 560, 270], [x + 560, 420]]), p.roof);
      let l = ""; for (let k = 0; k < 6; k++) l += `M${x} ${292 + k * 24}h560`; o += P(l, "none", 2, p.roofLine);
      o += bricks(x, 420, 560, 600, p, 11 + i) + P(poly([[x + 20, 430], [x + 170, 200], [x + 320, 430]]), p.cream, 4) + P(`M${x + 170} 215V430M${x + 95} 320V430M${x + 245} 320V430M${x + 62} 366H${x + 278}`, "none", 7, p.wood) + R(x, 414, 560, 18, p.frame);
      o += win(x + 80, 475, 180, 190, p, { rows: 2 }) + win(x + 370, 475, 130, 190, p, { cols: 1 }) + P(poly([[x + 30, 730], [x + 60, 695], [x + 290, 695], [x + 320, 730]]), p.roof) + R(x + 40, 730, 270, 290, p.frame) + win(x + 50, 735, 125, 200, p, { cols: 1, sill: false }) + win(x + 175, 735, 125, 200, p, { cols: 1, sill: false }) + R(x + 40, 935, 270, 85, p.cream);
      o += R(x + 365, 725, 140, 295, p.frame) + R(x + 382, 790, 106, 230, p[doors[i]]) + R(x + 382, 742, 106, 40, p.glass) + R(x + 398, 812, 32, 80, p.glass, 2) + R(x + 440, 812, 32, 80, p.glass, 2) + C(x + 474, 925, 6, p.cream, 2) + P(`M${x} 420V1020`, "none", 5); }
      o += paving(1080, H, W, 800, p) + R(0, 1020, W, 60, p.grass);
      for (let i = 0; i < 3; i++) o += R(i * 560 + 325, 1010, 140, 74, p.cream) + leaves(i * 560 + 130, 1010, 170, 55, 90, 20, p, 31 + i) + flowers(i * 560 + 130, 1000, 160, 40, 16, 9, "#ff8a2b", 40 + i);
      return o; };
    return bg + lit(s, "M260 0H1600V700L1180 1200H-200L-60 560Z");
  } },
  "thuisbatterij-omvormer": { draw() {
    const s = (p) => bricks(0, 0, W, 960, p, 5) + paving(960, H, W, 800, p) + win(70, 130, 300, 420, p) +
      P("M800 0V200M800 500V600M1010 330H1240V520", "none", 20) + P("M800 0V200M800 500V600M1010 330H1240V520", "none", 13, p.metal) +
      shadow(box(610, 220, 420, 300)) + R(590, 200, 420, 300, p.unit, 4, 26) + R(640, 250, 170, 100, p.grille, 3, 10) + P("M662 320l34-34 30 20 46-40", "none", 6, "#ccf822") + C(900, 300, 30, "#ccf822") + P("M885 297q7-10 15 0t15 0M885 308q7-10 15 0t15 0", "none", 3.5) + P("M640 420h320M640 440h320M640 460h320", "none", 3) +
      shadow(box(550, 630, 560, 380)) + R(520, 600, 560, 370, p.unit, 4, 26) + P("M520 720H1080M520 845H1080", "none", 3) + [660, 782, 905].map((y) => R(575, y - 6, 450, 12, "#ccf822", 2, 6)).join("") + R(560, 970, 60, 22, p.grille) + R(980, 970, 60, 22, p.grille) +
      R(1180, 520, 130, 190, p.unit, 3, 12) + [0, 1, 2].map((i) => R(1202, 545 + i * 52, 86, 34, i ? p.unitSide : p.soft, 2, 5)).join("") +
      pot(1420, 1080, 170, 170, p) + blades(1420, 915, 460, 13, p, 8) + pot(250, 1060, 130, 120, p) + leaves(250, 890, 130, 120, 110, 24, p, 6);
    return lit(s, "M0 1200V760L700 0H1420L420 1200Z M1500 0H1600V60L760 1200H560Z");
  } },
  "woonwijk-luchtfoto": { draw() {
    // isometrisch: elk huis heeft een zon- en een schaduwzijde
    const L = LIGHT, S = SHADE, r = rng(77); let s = R(0, 0, W, H, L.grass, 0);
    const iso = (u, v, z = 0) => [800 + (u - v) * 0.87, -260 + (u + v) * 0.5 - z];
    const q = (pts, f, w = 2.5) => P(poly(pts.map((a) => iso(...a))), f, w);
    for (let k = -1; k < 5; k++) { const v = k * 480 + 330; s += q([[-1200, v], [2800, v], [2800, v + 105], [-1200, v + 105]], "#3c9896") + q([[-1200, v - 18], [2800, v - 18], [2800, v], [-1200, v]], CREAM, 2); for (let u = -1100; u < 2700; u += 130) s += q([[u, v + 49], [u + 60, v + 49], [u + 60, v + 56], [u, v + 56]], CREAM, 0); }
    const car = (u, v, c) => q([[u, v + 40, 0], [u + 74, v + 40, 0], [u + 74, v + 40, 24], [u, v + 40, 24]], c) + q([[u, v, 24], [u + 74, v, 24], [u + 74, v + 40, 24], [u, v + 40, 24]], c) + q([[u + 74, v, 0], [u + 74, v + 40, 0], [u + 74, v + 40, 24], [u + 74, v, 24]], S.brick) + q([[u + 18, v + 4, 38], [u + 56, v + 4, 38], [u + 56, v + 36, 38], [u + 18, v + 36, 38]], S.glass);
    const house = (u, v, i) => { const a = 190, b = 150, z = 105, t = 185, m = v + b / 2; let o = P(poly([iso(u + a, v), iso(u + a + 95, v + 10), iso(u + a + 95, v + b + 10), iso(u + a, v + b), iso(u, v + b), iso(u + 40, v + b + 45), iso(u + a + 95, v + b + 45)]), INK, 0, INK, 'opacity=".28"');
      o += q([[u, v + b, 0], [u + a, v + b, 0], [u + a, v + b, z], [u, v + b, z]], i % 3 ? L.brick : L.cream) + q([[u + a, v, 0], [u + a, v + b, 0], [u + a, v + b, z], [u + a, m, t], [u + a, v, z]], S.brick);
      for (const w of [22, 118]) o += q([[u + w, v + b, 58], [u + w + 44, v + b, 58], [u + w + 44, v + b, 92], [u + w, v + b, 92]], L.glass, 2) + q([[u + w, v + b, 10], [u + w + 44, v + b, 10], [u + w + 44, v + b, 44], [u + w, v + b, 44]], L.glass, 2);
      o += q([[u + 78, v + b, 0], [u + 104, v + b, 0], [u + 104, v + b, 44], [u + 78, v + b, 44]], L.door, 2) + q([[u + a, v + 55, 45], [u + a, v + 95, 45], [u + a, v + 95, 85], [u + a, v + 55, 85]], S.glassAlt, 2);
      o += q([[u - 8, v - 10, z - 8], [u + a + 8, v - 10, z - 8], [u + a + 8, m, t], [u - 8, m, t]], S.roof) + q([[u - 8, v + b + 10, z - 8], [u + a + 8, v + b + 10, z - 8], [u + a + 8, m, t], [u - 8, m, t]], i % 2 ? L.roof : "#e8743a");
      const at = (f, g) => [u + f * a, m + g * (b / 2), t - g * (t - z)];
      if (i % 2) for (let c = 0; c < 4; c++) for (let d = 0; d < 2; d++) o += q([at(0.1 + c * 0.2, 0.14 + d * 0.38), at(0.28 + c * 0.2, 0.14 + d * 0.38), at(0.28 + c * 0.2, 0.48 + d * 0.38), at(0.1 + c * 0.2, 0.48 + d * 0.38)], "#0f4f5a", 1.8);
      else for (let d = 1; d < 5; d++) { const [x1, y1] = iso(...at(0, d / 5)), [x2, y2] = iso(...at(1, d / 5)); o += P(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, "none", 1.6, L.roofLine); }
      return o + q([[u + 20, m + 14, t - 20], [u + 48, m + 14, t - 20], [u + 48, m + 14, t + 38], [u + 20, m + 14, t + 38]], L.brickAlt, 2) + q([[u + 48, m - 14, t - 5], [u + 48, m + 14, t - 20], [u + 48, m + 14, t + 38], [u + 48, m - 14, t + 38]], S.brick, 2) + q([[u + 20, m - 14, t + 38], [u + 48, m - 14, t + 38], [u + 48, m + 14, t + 38], [u + 20, m + 14, t + 38]], CREAM, 2); };
    const tree = (u, v, i) => { const [x, y] = iso(u, v); return E(x + 34, y + 8, 50, 18, "#0c2f33", 0).replace("/>", ' opacity=".28"/>') + P(`M${n(x)} ${n(y)}v-44`, "none", 9, L.wood) + leaves(x, y - 72, 42, 46, 46, 13, i % 3 ? SHADE : LIGHT, 100 + i); };
    let i = 0; const items = [];
    for (let k = -1; k < 5; k++) { const v0 = k * 480;
      for (let u = -900; u < 2700; u += 270) { i++; const j = i; items.push([u + v0 + 200, () => house(u, v0 + 110, j)], [u + v0 + 20, () => tree(u + 230, v0 + 20, j)]); if (r() > 0.45) items.push([u + v0 + 330 + 60, () => car(u + r() * 80, v0 + 385, [L.soft, CREAM, L.door][j % 3])]); if (r() > 0.4) items.push([u + v0 + 300, () => tree(u + 235, v0 + 285, j + 50)]); } }
    items.sort((a, b) => a[0] - b[0]);
    return s + items.map((t) => t[1]()).join("");
  } },
  "warm-op-de-bank": { draw() {
    const s = (p) => R(0, 0, W, 900, p.wall, 0) + R(0, 850, W, 60, p.frame) + boards(910, H, W, 800, p) + R(120, 90, 560, 560, p.frame) + gardenView(150, 120, 500, 500, 8, true) + R(393, 120, 16, 500, p.frame) + R(150, 360, 500, 16, p.frame) + R(95, 650, 610, 24, p.frame) + picture(1010, 130, 250, 300, p) + lamp(1470, 960, 560, p) + sofa(290, 520, 1010, 450, p) +
      R(390, 600, 160, 150, p.door, 3, 24) +
      P("M760 535q140-26 290 6l24 300q10 90-20 150q-60 24-110-8q-50 30-100 0q-60 22-104-6q-6-240 20-442Z", p.cream) + P("M752 640q160-20 310 6M744 720q170-20 326 6M742 800q170-20 334 6M742 880q170-20 330 6", "none", 12, p.soft2Alt) + P("M860 530q-20 220-10 460M970 532q10 220 4 455", "none", 2.5) +
      P("M560 1100v100", "none", 16) + E(560, 1090, 250, 46, p.wood) + P("M480 985h120v70q0 40-60 40t-60-40Z", p.unit) + P("M600 1005q46 0 40 34t-46 26", "none", 9) + E(540, 985, 60, 13, p.wood) + P("M515 955q-22-34 0-64t0-62M560 955q-22-34 0-64t0-62", "none", 5, CREAM) + P("M650 1082l110-16 40 26-116 16Z", p.soft2) + P("M650 1068l110-16 40 26-116 16Z", p.soft);
    return lit(s, "M0 1200V640L520 0H1240L560 1200Z M1360 0H1520L900 1200H760Z");
  } },
  "radiator-interieur": { draw() {
    const s = (p) => R(0, 0, W, 960, p.wall, 0) + R(0, 900, W, 70, p.frame) + boards(970, H, W, 800, p) + R(520, 80, 560, 470, p.frame) + gardenView(550, 110, 500, 410, 13) + R(792, 110, 16, 410, p.frame) + R(550, 300, 500, 16, p.frame) + R(480, 550, 640, 30, p.frame) + P("M380 44H1220", "none", 15) + C(375, 44, 15, p.soft) + C(1225, 44, 15, p.soft) +
      P("M400 48h190q0 400-60 860H390q20-500 10-860Z", p.soft) + P("M440 50q0 440-16 850M490 50q0 440-30 850M545 50q-6 440-40 850", "none", 3) + P("M1010 48h190q-10 400 10 860h-140q-56-460-60-860Z", p.soft) + P("M1055 50q6 440 40 850M1110 50q0 440 30 850M1160 50q0 440 14 850", "none", 3) +
      shadow(box(590, 640, 470, 290)) + radiator(570, 620, 460, 290, p, 12) + R(680, 510, 90, 40, p.pot) + blades(725, 512, 130, 9, p, 3) +
      pot(230, 1080, 170, 180, p) + blades(230, 905, 540, 15, p, 12) + E(1400, 900, 130, 26, p.wood) + P("M1320 915l-34 190M1480 915l34 190M1400 924v176", "none", 13, p.wood) + R(1320, 852, 150, 24, p.door) + R(1335, 828, 140, 24, p.cream) + P("M1360 828v-54h70v54Z", p.soft);
    return lit(s, "M420 1200L980 0H1600V300L1120 1200Z M0 1200V820L400 0H620L150 1200Z");
  } },
  thermostaat: { draw() {
    const s = (p) => R(0, 0, W, H, p.wall, 0) + picture(60, 120, 330, 420, p) + R(1330, 0, 270, H, p.frame) + R(1400, 0, 200, H, p.door) + P("M1450 90h150v430h-150ZM1450 610h150v430h-150Z", "none", 4) + C(1432, 640, 22, p.glass) +
      shadow("M800 610m-300 0a300 300 0 1 0 600 0a300 300 0 1 0-600 0", 0.3).replace("<path", '<path transform="translate(34 44)"') + C(800, 600, 300, p.unit, 5) + C(800, 600, 262, p.grille, 4) + P("M640 770A235 235 0 1 1 960 770", "none", 20, p.ring) + P("M640 770A235 235 0 0 1 800 365", "none", 20, "#ff9a28") + C(800, 365, 19, CREAM, 4) +
      P("M680 548q6-52 56-52t50 48q0 34-46 72l-60 58h112", "none", 24, CREAM) + P("M836 524l48-28v178", "none", 24, CREAM) + C(942, 508, 14, "none", 8, CREAM) +
      R(190, 760, 150, 220, p.unit, 4, 12) + R(228, 810, 74, 120, p.unitSide, 3, 8) + P("M228 870h74", "none", 3) + R(0, 1110, W, 90, p.frame) + pot(1130, 1200, 150, 90, p) + blades(1130, 1110, 330, 11, p, 14);
    return lit(s, "M0 1200V900L640 0H1180L460 1200Z M1290 0H1600V120L980 1200H640Z");
  } },
  "warmtepomp-tuinpad": { draw() {
    const s = (p) => R(0, 0, W, H, SKY, 0) + bricks(620, 0, 980, 830, p, 9) + P("M620 0V830", "none", 5) + leaves(250, 420, 360, 330, 420, 30, p, 17) + R(0, 700, 620, 140, p.wood) + P("M70 700v140M150 700v140M230 700v140M310 700v140M390 700v140M470 700v140M550 700v140", "none", 3) +
      R(1210, 130, 290, 700, p.frame) + R(1240, 220, 230, 610, p.door) + R(1240, 155, 230, 50, p.glass) + R(1270, 260, 170, 240, p.glass) + P("M1355 260v240M1270 380h170", "none", 7, p.frame) + R(1270, 540, 170, 250, "none") + C(1445, 560, 11, p.glass) + R(1170, 830, 380, 40, p.cream) +
      win(730, 130, 330, 300, p) + R(0, 830, 1170, H, p.grass) + paving(870, H, W, 1360, p) + P("M0 830H1020L560 1200H0Z", p.grass) +
      shadow("M700 860H1130L1180 900H640Z", 0.4) + R(660, 836, 440, 36, p.cream) + pump(680, 550, 400, p) + leaves(120, 860, 200, 130, 170, 26, p, 23) + flowers(120, 840, 190, 100, 38, 12, "#ff8a2b", 24) + leaves(480, 930, 150, 90, 120, 22, p, 25) + flowers(480, 915, 130, 70, 24, 10, "#ffd25a", 26) + pot(1130, 960, 110, 110, p) + leaves(1130, 810, 90, 80, 80, 20, p, 27);
    return lit(s, "M520 1200L1010 0H1600V520L1330 1200Z M0 1200V520L360 0H640L200 1200Z");
  } },
  "warmtepomp-gazon": { draw() {
    const s = (p) => { const t = rng(4711); let o = R(0, 0, W, H, SKY, 0) + E(330, 160, 250, 30, SKY2, 0) + E(460, 200, 200, 22, SKY2, 0) + P("M0 640Q260 470 760 640V860H0Z", "#2f7d63");
      o += R(700, 60, 900, 800, p.cream) + R(660, 30, 940, 52, p.roof); for (let x = 720; x < 1040; x += 40) o += R(x, 82, 40, 778, p.wood, 2.5);
      return o + R(1100, 200, 430, 600, p.frame) + gardenView(1125, 225, 380, 550, 15) + R(1305, 225, 18, 550, p.frame) + R(0, 840, W, 360, p.grass) + P(Array.from({ length: 90 }, () => { const x = t() * W, y = 870 + t() * 320; return `M${n(x)} ${n(y)}l-6-18M${n(x)} ${n(y)}l4-22M${n(x)} ${n(y)}l12-14`; }).join(""), "none", 3, p.grassAlt) +
        P("M250 860q20-260-10-420l50 10q-10 200 26 410Z", p.wood) + leaves(260, 370, 270, 260, 330, 30, p, 41) + shadow("M690 900H1130L1230 960H640Z", 0.4) + R(660, 900, 440, 40, p.cream) + pump(690, 480, 370, p, 2) + leaves(1370, 890, 220, 90, 180, 24, p, 43) + flowers(1370, 870, 200, 70, 34, 12, "#ff8a2b", 44) + leaves(520, 910, 110, 70, 90, 20, p, 45); };
    return lit(s, "M0 1200V980L620 0H1230L560 1200Z M1340 0H1600V260L980 1200H700Z");
  } },
  "warmtepomp-muur": { draw() {
    const s = (p) => { const t = rng(815); return bricks(0, 0, W, 1040, p, 19, 92, 34) + R(0, 1040, W, 160, p.pave) + P(Array.from({ length: 120 }, () => { const x = t() * W, y = 1060 + t() * 130; return `M${n(x)} ${n(y)}q14-14 28 0`; }).join(""), "none", 4, p.paveLine) + win(1210, -160, 330, 400, p) +
      P("M1290 520H1420V1040", "none", 34) + P("M1290 520H1420V1040", "none", 26, p.cream) + shadow("M400 330H1290L1370 440V940H480Z", 0.4) + P("M470 870v110h50V870M1070 870v110h50V870", p.grille) + pump(370, 330, 820, p) + leaves(90, 330, 200, 420, 330, 36, p, 51) + leaves(230, 60, 330, 120, 200, 34, p, 52) + leaves(1480, 1040, 160, 90, 110, 26, p, 53) + flowers(1480, 1020, 140, 70, 24, 13, "#ffd25a", 54); };
    return lit(s, "M0 1200V1000L760 0H1360L620 1200Z M1480 0H1600V200L960 1200H760Z");
  } },
  "daken-zonnepanelen": { draw() {
    const p = LIGHT; let l = "", s = R(0, 0, W, H, SKY, 0) + C(1290, 230, 120, SUN, 0) + C(1290, 230, 165, "none", 5, "#ffd98a") + E(420, 170, 300, 34, SKY2, 0) + E(600, 214, 220, 24, SKY2, 0) + E(1330, 330, 260, 26, SKY2, 0);
    s += leaves(120, 560, 240, 170, 220, 26, SHADE, 61) + leaves(1500, 600, 220, 150, 200, 26, SHADE, 62);
    s += chimney(420, 240, 120, 220, LIGHT) + R(490, 240, 50, 220, INK, 0).replace("/>", ' opacity=".3"/>');
    for (let k = 1; k < 14; k++) l += `M0 ${420 + k * 44}H${W}`; for (let k = 0; k < 14; k++) for (let i = 0; i < 28; i++) l += `M${i * 60 + (k % 2) * 30} ${420 + k * 44}v44`;
    s += clip(poly([[330, 420], [1390, 420], [1600, 960], [1600, 1030], [0, 1030], [0, 1010]]), R(0, 400, W, 700, p.roof, 0) + P(l, "none", 2.2, p.roofLine)) + P("M0 1010L330 420H1390L1600 960", "none", 5) + R(315, 404, 1090, 26, p.brickAlt, 3, 10);
    s += shadow(poly([[505, 520], [1280, 520], [1130, 925], [330, 925]]), 0.35) + panels(500, 500, 4, 2, 190, 195, 75);
    s += R(0, 1020, W, 34, CREAM) + bricks(0, 1054, W, 146, SHADE, 63) + win(260, 1090, 260, 240, SHADE) + win(1040, 1090, 260, 240, SHADE);
    return s + P("M640 300q26-24 40 0q18-22 42 0M760 240q20-18 30 0q14-16 32 0", "none", 6);
  } },
  "besneeuwde-straat": { draw() {
    const p = SHADE, r = rng(88), SN = "#f3f5e6"; let s = R(0, 0, W, H, "#1d7f86", 0) + C(1180, 170, 70, CREAM, 0) + P("M0 560Q400 420 800 540T1600 500V800H0Z", "#14585d", 0);
    for (let i = 0; i < 3; i++) { const x = i * 540 - 10, b = i === 1 ? LIGHT : SHADE, on = (k) => ({ glass: (i + k) % 3 ? SUN : undefined });
      s += chimney(x + 410, 190, 74, 160, p) + R(x + 398, 160, 98, 18, SN, 2, 9) + bricks(x + 20, 440, 480, 480, { ...b, brick: i === 1 ? "#d9582a" : b.brick }, 80 + i) + R(x + 20, 440, 480, 480, "none") + P(poly([[x - 10, 450], [x + 260, 210], [x + 530, 450]]), SN, 4) + P(poly([[x + 90, 440], [x + 260, 288], [x + 430, 440]]), p.cream) + C(x + 260, 385, 28, SUN);
      s += win(x + 70, 500, 150, 150, p, on(0)) + win(x + 300, 500, 150, 150, p, on(1)) + win(x + 70, 720, 180, 150, p, on(2)) + [[70, 650, 150], [300, 650, 150], [70, 870, 180]].map(([a, y, w]) => R(x + a - 18, y - 6, w + 36, 14, SN, 2, 7)).join("") + R(x + 330, 710, 120, 210, p.frame) + R(x + 346, 728, 88, 192, i === 1 ? p.door : p.soft) + R(x + 362, 746, 56, 50, SUN, 2) + R(x + 312, 694, 156, 20, SN, 3, 10); }
    s += P("M0 905Q200 880 420 905T860 900T1300 905T1600 895V1200H0Z", SN) + P("M480 1200L720 930H880L1240 1200Z", "#b9dcd6") + P("M620 1200L770 940M1060 1200L840 940", "none", 9, "#8ec3be");
    s += pump(1190, 860, 190, SHADE) + P("M1182 850q50-26 110-18t112-2l6 18-22 10H1186Z", SN);
    for (const [x, y, h] of [[110, 1090, 620], [1530, 1120, 720]]) { let t = `M${x} ${y}V${y - h * 0.6}`; for (let k = 0; k < 8; k++) { const d = k % 2 ? 1 : -1, yy = y - h * (0.3 + k * 0.07); t += `M${x} ${n(yy)}q${d * 40}-50 ${d * (150 - k * 10)}-${n(130)}M${n(x + d * 60)} ${n(yy - 62)}q${d * 10}-40 ${d * 20}-90`; } s += P(t, "none", 15) + P(t, "none", 4, SN, 'transform="translate(-3 -4)"'); }
    s += P("M960 1010V640", "none", 13) + P("M930 640l10-70h40l10 70Z", SUN) + P("M925 570h70l-35-26Z", SN);
    s += E(960, 612, 120, 120, SUN, 0).replace("/>", ' opacity=".2"/>');
    for (let i = 0; i < 230; i++) s += C(r() * W, r() * H, 2.5 + r() * 5, SN, 0);
    return s;
  } },
  "monteur-ketel": { draw() {
    const s = (p) => R(0, 0, W, 1000, p.wall, 0) + R(0, 960, W, 60, p.frame) + boards(1020, H, W, 800, p) +
      P("M1060 120V0M1180 120V0M1300 120V0M1120 700V960M1240 700V960", "none", 24) + P("M1060 120V0M1180 120V0M1300 120V0M1120 700V960M1240 700V960", "none", 16, p.soft) +
      shadow(box(970, 150, 460, 580)) + R(940, 120, 460, 580, p.unit, 4, 22) + R(990, 180, 360, 270, p.grille, 4, 10) + P("M1020 220h130v90h-130ZM1190 220h120M1190 250h120M1190 280h80", "none", 5, p.ring) + C(1070, 380, 34, p.unit) + P("M1070 380l18-20", "none", 6, "#e2521c") + P("M1140 400q40-60 90 0t90-20", "none", 8, "#ff9a28") + P("M1140 420q50 30 90-10t90 10", "none", 8, "#ccf822") + R(1090, 530, 160, 70, p.grille, 3, 10) + P("M1115 570h60", "none", 7, "#ccf822") + C(1220, 565, 11, "#ff9a28") +
      R(80, 180, 330, 24, p.wood) + R(110, 90, 60, 90, p.soft) + R(180, 110, 50, 70, p.cream) + pot(330, 180, 80, 60, p) + leaves(330, 95, 60, 45, 36, 16, p, 71) +
      // monteur, van achteren gezien
      P("M330 1200Q318 760 420 660Q520 610 640 640Q770 660 800 790Q830 960 810 1200Z", p.soft) + P("M455 650L470 1200M690 655L700 1200", "none", 44) + P("M455 650L470 1200M690 655L700 1200", "none", 37, p.door) + P("M440 880H712V1200H446Z", p.door) + R(500, 940, 150, 110, p.wall, 3, 8) +
      P("M530 640q-6-50 0-90h100q6 40 4 90q-50 40-104 0Z", "#c9764a") + P("M480 470q-6-110 100-116t106 106q4 112-54 130t-104-6q-44-24-48-114Z", "#5a2c1b") + E(686, 492, 20, 32, "#c9764a") + P("M470 440q-6-120 112-126t118 118q-110-34-230 8Z", CAP[0]) + P("M690 428q70 0 84 30q-40 6-80-6Z", CAP[1]) +
      P("M720 690Q830 700 890 600L1000 470L1066 520L960 690Q890 830 770 850Z", p.soft) + P("M985 488l28-34q34-40 62-22t10 50l-34 44Z", "#c9764a") + P("M1070 446l54-32", "none", 26) + P("M1070 446l54-32", "none", 19, "#ff9a28") + P("M1124 414l56-34", "none", 8) +
      P("M60 1090h250v110H60Z", p.wood) + P("M110 1090q0-60 75-60t75 60", "none", 14) + R(168, 1108, 34, 40, p.glass);
    return lit(s, "M260 1200L900 0H1600V240L1000 1200Z M0 1200V560L330 0H520L60 1200Z");
  } },
};

const only = process.argv[2];
const jobs = [];
const base = { shade: { ...SHADE }, light: { ...LIGHT }, sun: SUN, cap: CAP };
for (const [dir, theme] of Object.entries(THEMES)) {
  Object.assign(SHADE, base.shade, theme.shade); Object.assign(LIGHT, base.light, theme.light); SUN = theme.sun ?? base.sun; CAP = theme.cap ?? base.cap;
  const recolour = (svg) => (theme.swap ? svg.replace(/#[0-9a-f]{6}/g, (c) => theme.swap[c] ?? c) : svg);
  mkdirSync(`public/images/${dir}`, { recursive: true });
  for (const [name, { w = W, h = H, draw }] of Object.entries(scenes)) {
    if (!only || only === name || only === dir) jobs.push({ file: `public/images/${dir}/${name}.webp`, w, h, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${recolour(draw())}</svg>` });
  }
}
await Promise.all(jobs.map(async ({ file, w, h, svg }) => {
  const grain = await sharp({ create: { width: w, height: h, channels: 3, background: "#808080", noise: { type: "gaussian", mean: 128, sigma: 9 } } }).png().toBuffer();
  await sharp(Buffer.from(svg), { limitInputPixels: false, unlimited: true }).flatten({ background: SKY }).composite([{ input: grain, blend: "soft-light" }]).webp({ quality: 80 }).toFile(file);
}));
