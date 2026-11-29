// Build-time map drawings (SVG paths) generated from the same place data as the live maps.
// Used as the instant first frame / no-WebGL fallback and as visuals for Activities tiles.
// Runs only during `astro build` (Node), never in the browser.
import { geoOrthographic, geoPath, geoGraticule10, geoInterpolate, geoEqualEarth, geoMercator, geoBounds, geoArea } from 'd3-geo';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { feature } from 'topojson-client';
import { places, base, type Place } from './places';
import { activeIsos } from '../scripts/map-style';

// Resolved from the project root: the build runs from there (npm scripts).
const COUNTRIES_110M = join(process.cwd(), 'public/geojson/countries-110m.geojson');
const COUNTRIES_10M = join(process.cwd(), 'node_modules/world-atlas/countries-10m.json');

let cache110: any;
const countries110 = () => (cache110 ??= JSON.parse(readFileSync(COUNTRIES_110M, 'utf8')));
let cache10: any;
const countries10 = () => {
  if (!cache10) {
    const topo = JSON.parse(readFileSync(COUNTRIES_10M, 'utf8'));
    cache10 = feature(topo, topo.objects.countries);
  }
  return cache10;
};

const areas = () => places.filter((p) => p.properties.kind === 'area');

export function globeSvg(size = 800, rotate: [number, number] = [-80, -12]) {
  const countries = countries110();
  const proj = geoOrthographic().scale(size / 2 - 2).translate([size / 2, size / 2]).rotate(rotate).clipAngle(90).precision(0.5);
  const path = geoPath(proj).digits(0);
  const isos = activeIsos(places);
  const arcs = areas().map((p) => {
    const f = geoInterpolate(base.geometry.coordinates, p.geometry.coordinates);
    return path({ type: 'LineString', coordinates: Array.from({ length: 65 }, (_, i) => f(i / 64)) } as any);
  });
  // Points on the far side of the globe are hidden (d3 clips them).
  const visible = (c: [number, number]) => geoPath(proj)({ type: 'Point', coordinates: c } as any) !== null;
  return {
    size,
    sphere: path({ type: 'Sphere' } as any) ?? '',
    graticule: path(geoGraticule10()) ?? '',
    land: path(countries) ?? '',
    active: countries.features.filter((f: any) => isos.includes(f.properties.iso)).map((f: any) => path(f)).join(''),
    arcs: arcs.filter(Boolean) as string[],
    dots: places
      .filter((p) => visible(p.geometry.coordinates))
      .map((p) => { const [x, y] = proj(p.geometry.coordinates)!; return { kind: p.properties.kind, x, y }; }),
  };
}

// Flat world map (Equal Earth). All flat maps share one projection/width so the land path can be
// emitted once per page (<WorldDefs />) and reused with <use href="#world-land">.
const WORLD_W = 1200;
export function worldLand() {
  const countries = { ...countries110(), features: countries110().features.filter((f: any) => f.properties.name !== 'Antarctica') };
  const proj = geoEqualEarth().fitWidth(WORLD_W, countries);
  return geoPath(proj).digits(0)(countries) ?? '';
}
export function worldSvg(subset: Place[] = places) {
  const width = WORLD_W;
  const countries = { ...countries110(), features: countries110().features.filter((f: any) => f.properties.name !== 'Antarctica') };
  const proj = geoEqualEarth().fitWidth(WORLD_W, countries);
  const path = geoPath(proj).digits(0);
  const [[, y0], [, y1]] = path.bounds(countries);
  const isos = activeIsos(subset);
  const b = proj(base.geometry.coordinates)!;
  return {
    width,
    height: Math.ceil(y1 - y0 + 2),
    active: countries.features.filter((f: any) => isos.includes(f.properties.iso)).map((f: any) => path(f)).join(''),
    base: { x: b[0], y: b[1] },
    arcs: subset.filter((p) => p.properties.kind !== 'base').map((p) => {
      const f = geoInterpolate(base.geometry.coordinates, p.geometry.coordinates);
      return path({ type: 'LineString', coordinates: Array.from({ length: 49 }, (_, i) => f(i / 48)) } as any) ?? '';
    }),
    dots: subset.map((p) => { const [x, y] = proj(p.geometry.coordinates)!; return { id: p.properties.id, kind: p.properties.kind, name: p.properties.nameEn, x, y }; }),
  };
}

// Close-up of one place with Natural Earth 1:10m coastlines (e.g. Yoron Island).
export function closeupSvg(placeId: string, opts: { width?: number; height?: number; spanDeg?: number } = {}) {
  const { width = 800, height = 560, spanDeg = 1.6 } = opts;
  const p = places.find((x) => x.properties.id === placeId);
  if (!p) throw new Error(`closeupSvg: unknown place ${placeId}`);
  const [lng, lat] = p.geometry.coordinates;
  const box = { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: [[lng - spanDeg, lat - spanDeg * 0.7], [lng + spanDeg, lat + spanDeg * 0.7]] } };
  const proj = geoMercator().fitExtent([[0, 0], [width, height]], box as any).clipExtent([[-2, -2], [width + 2, height + 2]]);
  const path = geoPath(proj).digits(1);
  // Only countries whose bounds overlap the box (keeps the inline SVG small).
  const [w, e, s, n] = [lng - spanDeg * 1.2, lng + spanDeg * 1.2, lat - spanDeg, lat + spanDeg];
  const near = countries10().features.filter((f: any) => {
    if (geoArea(f) > 2 * Math.PI) return false; // skip features with inverted rings in the 10m data (e.g. Maldives)
    const [[x0, y0], [x1, y1]] = geoBounds(f);
    return x0 <= e && x1 >= w && y0 <= n && y1 >= s;
  });
  const [x, y] = proj([lng, lat])!;
  return { width, height, land: path({ type: 'FeatureCollection', features: near } as any) ?? '', x, y, name: p.properties.nameEn };
}
