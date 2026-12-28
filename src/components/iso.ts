// Tekenen in ruimtelijke coördinaten: x loopt naar rechtsonder, y naar linksonder, z omhoog.
export type P3 = [number, number, number];
export const S = 37;
const OX = 452;
const OY = 196;
const r = (v: number) => Math.round(v * 10) / 10;
export const pt = ([x, y, z]: P3) => `${r(OX + (x - y) * 0.9 * S)} ${r(OY + ((x + y) * 0.4 - z * 0.85) * S)}`;
export const line = (...p: P3[]) => `M${p.map(pt).join("L")}`;
export const area = (...p: P3[]) => `${line(...p)}Z`;
/** Vlak evenwijdig aan de voorgevel (vaste y) of aan de zijgevel (vaste x). */
export const front = (y: number, x: number, z: number, w: number, h: number) => area([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]);
export const side = (x: number, y: number, z: number, w: number, h: number) => area([x, y, z], [x, y + w, z], [x, y + w, z + h], [x, y, z + h]);
export const top = (x: number, y: number, z: number, w: number, d: number) => area([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);
