// Renders a flat-shaded preview PNG of an STL file (binary or ASCII) — used for the
// 2022 hackathon models so the site shows the real artefacts, not stand-in images.
// Usage: node scripts/render-stl.mjs <in.stl> <out.png> [yawDeg] [pitchDeg]
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const [inp, out, yawArg = '35', pitchArg = '-25'] = process.argv.slice(2);
const buf = await readFile(inp);
const tris = [];
const isAscii = buf.slice(0, 5).toString() === 'solid' && buf.includes(Buffer.from('facet'));
if (isAscii) {
  const v = [...buf.toString().matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].map((m) => [+m[1], +m[2], +m[3]]);
  for (let i = 0; i + 2 < v.length; i += 3) tris.push([v[i], v[i + 1], v[i + 2]]);
} else {
  const n = buf.readUInt32LE(80);
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12;
    const p = (k) => [buf.readFloatLE(o + k * 12), buf.readFloatLE(o + k * 12 + 4), buf.readFloatLE(o + k * 12 + 8)];
    tris.push([p(0), p(1), p(2)]);
  }
}
const yaw = (+yawArg * Math.PI) / 180, pitch = (+pitchArg * Math.PI) / 180;
// Z-up (Blender) -> rotate around Z (yaw) then X (pitch)
const rot = ([x, y, z]) => {
  const x1 = x * Math.cos(yaw) - y * Math.sin(yaw), y1 = x * Math.sin(yaw) + y * Math.cos(yaw);
  const y2 = y1 * Math.cos(pitch) - z * Math.sin(pitch), z2 = y1 * Math.sin(pitch) + z * Math.cos(pitch);
  return [x1, z2, y2]; // screen x, screen y(up), depth
};
const R = tris.map((t) => t.map(rot));
let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
for (const t of R) for (const [x, y] of t) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
const S = 1200, pad = 90, scale = (S - pad * 2) / Math.max(maxX - minX, maxY - minY);
const ox = (S - (maxX - minX) * scale) / 2, oy = (S - (maxY - minY) * scale) / 2;
const light = [-0.4, 0.6, -0.7]; const ll = Math.hypot(...light); light.forEach((_, i, a) => (a[i] /= ll));
const polys = [];
for (const [a, b, c] of R) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0];
  const nl = Math.hypot(nx, ny, nz) || 1;
  const d = Math.abs((nx * light[0] + ny * light[1] + nz * light[2]) / nl);
  const g = Math.round(70 + 170 * d);
  const pts = [a, b, c].map(([x, y]) => `${(ox + (x - minX) * scale).toFixed(1)},${(S - (oy + (y - minY) * scale)).toFixed(1)}`).join(' ');
  polys.push({ z: (a[2] + b[2] + c[2]) / 3, s: `<polygon points="${pts}" fill="rgb(${g},${g},${g + 4})" stroke="rgb(${g},${g},${g + 4})" stroke-width="0.6"/>` });
}
polys.sort((p, q) => q.z - p.z);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">${polys.map((p) => p.s).join('')}</svg>`;
await sharp(Buffer.from(svg), { limitInputPixels: false }).resize(900).webp({ quality: 86 }).toFile(out);
console.log(`${tris.length} triangles -> ${out}`);
