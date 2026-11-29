// Build-time orthographic globe as SVG paths. Used as the instant first frame of the
// hero and as the fallback when WebGL is unavailable. Runs only during `astro build`.
import { geoOrthographic, geoPath, geoGraticule10, geoInterpolate } from 'd3-geo';
import { readFileSync } from 'node:fs';
import { places as publishedPlaces } from './places';
import { join } from 'node:path';
// Resolved from the project root: the build runs from there (npm scripts).
const COUNTRIES = join(process.cwd(), 'public/geojson/countries-110m.geojson');

export function globeSvg(size = 800, rotate: [number, number] = [-80, -12]) {
  const countries = JSON.parse(readFileSync(COUNTRIES, 'utf8'));
  const pts = publishedPlaces as any[];
  const proj = geoOrthographic().scale(size / 2 - 2).translate([size / 2, size / 2]).rotate(rotate).clipAngle(90).precision(0.5);
  const path = geoPath(proj);
  const isos = pts.filter((p) => p.properties.kind === 'area').map((p) => p.properties.iso);
  const base = pts.find((p) => p.properties.kind === 'base');
  const arcs = pts
    .filter((p) => p.properties.kind === 'area')
    .map((p) => {
      const f = geoInterpolate(base.geometry.coordinates, p.geometry.coordinates);
      return path({ type: 'LineString', coordinates: Array.from({ length: 65 }, (_, i) => f(i / 64)) } as any);
    });
  const project = (c: [number, number]) => {
    const r = proj(c);
    return r ? { x: r[0], y: r[1] } : null;
  };
  return {
    size,
    sphere: path({ type: 'Sphere' } as any) ?? '',
    graticule: path(geoGraticule10()) ?? '',
    land: path(countries) ?? '',
    active: countries.features.filter((f: any) => isos.includes(f.properties.iso)).map((f: any) => path(f)).join(''),
    arcs: arcs.filter(Boolean) as string[],
    dots: pts.map((p) => ({ kind: p.properties.kind as string, ...project(p.geometry.coordinates) })).filter((d) => d.x !== undefined),
  };
}

// Flat world map (Equal Earth) for the Impact map fallback / first frame.
import { geoEqualEarth } from 'd3-geo';
export function worldSvg(width = 1200) {
  const countries = JSON.parse(readFileSync(COUNTRIES, 'utf8'));
  countries.features = countries.features.filter((f: any) => f.properties.name !== 'Antarctica');
  const pts = publishedPlaces as any[];
  const proj = geoEqualEarth().fitWidth(width, countries);
  const path = geoPath(proj);
  const [[, y0], [, y1]] = path.bounds(countries);
  const isos = pts.filter((p) => p.properties.kind === 'area').map((p) => p.properties.iso);
  return {
    width,
    height: Math.ceil(y1 - y0 + 2),
    land: path(countries) ?? '',
    active: countries.features.filter((f: any) => isos.includes(f.properties.iso)).map((f: any) => path(f)).join(''),
    dots: pts.map((p) => { const [x, y] = proj(p.geometry.coordinates)!; return { id: p.properties.id, kind: p.properties.kind, x, y }; }),
  };
}

// Close-up of the mapped areas (central/east Africa) for the Activities tile.
import { geoMercator } from 'd3-geo';
export function regionSvg(width = 800, height = 600) {
  const countries = JSON.parse(readFileSync(COUNTRIES, 'utf8'));
  const pts = publishedPlaces as any[];
  const isos = pts.filter((p) => p.properties.kind === 'area').map((p) => p.properties.iso);
  const active = { type: 'FeatureCollection', features: countries.features.filter((f: any) => isos.includes(f.properties.iso)) };
  const proj = geoMercator().fitExtent([[width * 0.18, height * 0.2], [width * 0.82, height * 0.8]], active as any);
  const path = geoPath(proj);
  return {
    width, height,
    graticule: path(geoGraticule10()) ?? '',
    land: path(countries) ?? '',
    active: active.features.map((f: any) => ({ d: path(f), name: f.properties.name })),
    labels: pts.filter((p) => p.properties.kind === 'area').map((p) => { const [x, y] = proj(p.geometry.coordinates)!; return { x, y, name: p.properties.nameEn }; }),
  };
}
