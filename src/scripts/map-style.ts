// Shared MapLibre style for the Hero globe and the Impact map.
// Everything is local (Natural Earth GeoJSON) — no tile server, no API key, no glyphs.
import type { StyleSpecification } from 'maplibre-gl';
import type { Place } from '../lib/places';

export type { Place };

const C = {
  ink: '#08090b',
  land: '#2a2f38',
  border: 'rgba(255,255,255,0.16)',
  grid: 'rgba(255,255,255,0.06)',
  green: '#3cc48f',
  pin: '#f26b2a',
};

function graticule(step = 30) {
  const lines: [number, number][][] = [];
  for (let lng = -180; lng < 180; lng += step) lines.push(Array.from({ length: 37 }, (_, i) => [lng, -90 + i * 5] as [number, number]));
  for (let lat = -60; lat <= 60; lat += step) lines.push(Array.from({ length: 73 }, (_, i) => [-180 + i * 5, lat] as [number, number]));
  return { type: 'FeatureCollection', features: lines.map((coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } })) };
}

// Great-circle arc between two [lng, lat] points.
export function arc(a: [number, number], b: [number, number], n = 96): [number, number][] {
  const rad = Math.PI / 180;
  const toV = ([lng, lat]: [number, number]) => [Math.cos(lat * rad) * Math.cos(lng * rad), Math.cos(lat * rad) * Math.sin(lng * rad), Math.sin(lat * rad)];
  const p = toV(a), q = toV(b);
  const d = Math.acos(Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]));
  if (d < 1e-6) return [a, b];
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, s1 = Math.sin((1 - t) * d) / Math.sin(d), s2 = Math.sin(t * d) / Math.sin(d);
    const v = [s1 * p[0] + s2 * q[0], s1 * p[1] + s2 * q[1], s1 * p[2] + s2 * q[2]];
    return [Math.atan2(v[1], v[0]) / rad, Math.atan2(v[2], Math.hypot(v[0], v[1])) / rad] as [number, number];
  });
}

/** ISO codes of countries shown as a whole ("country" precision areas). */
export const activeIsos = (places: Place[]) =>
  [...new Set(places.filter((p) => p.properties.kind === 'area' && p.properties.precision === 'country').flatMap((p) => p.properties.iso ?? []))];

export function buildStyle(opts: { countriesUrl: string; places: Place[]; globe: boolean }): StyleSpecification {
  const base = opts.places.find((p) => p.properties.kind === 'base');
  const areas = opts.places.filter((p) => p.properties.kind === 'area');
  const isos = activeIsos(opts.places);
  // Arcs from the base to each mapped area: "mapping from Sagamihara to the world".
  const arcs = base
    ? areas.map((p) => ({ type: 'Feature', properties: { id: p.properties.id }, geometry: { type: 'LineString', coordinates: arc(base.geometry.coordinates, p.geometry.coordinates) } }))
    : [];
  const points = opts.places.map((p) => ({ ...p, properties: { id: p.properties.id, kind: p.properties.kind } }));

  return {
    version: 8,
    projection: { type: opts.globe ? 'globe' : 'mercator' },
    sky: opts.globe ? { 'atmosphere-blend': 0.75, 'sky-color': C.ink, 'horizon-color': '#2a4a40', 'fog-color': C.ink } : undefined,
    sources: {
      countries: { type: 'geojson', data: opts.countriesUrl },
      graticule: { type: 'geojson', data: graticule() as GeoJSON.FeatureCollection },
      arcs: { type: 'geojson', lineMetrics: true, data: { type: 'FeatureCollection', features: arcs } as GeoJSON.FeatureCollection },
      places: { type: 'geojson', data: { type: 'FeatureCollection', features: points } as unknown as GeoJSON.FeatureCollection, promoteId: 'id' },
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': C.ink } },
      { id: 'graticule', type: 'line', source: 'graticule', paint: { 'line-color': C.grid, 'line-width': 0.6 } },
      { id: 'land', type: 'fill', source: 'countries', paint: { 'fill-color': C.land } },
      { id: 'land-active', type: 'fill', source: 'countries', filter: ['in', ['get', 'iso'], ['literal', isos]], paint: { 'fill-color': C.green, 'fill-opacity': 0.26 } },
      { id: 'borders', type: 'line', source: 'countries', paint: { 'line-color': C.border, 'line-width': 0.5 } },
      { id: 'border-active', type: 'line', source: 'countries', filter: ['in', ['get', 'iso'], ['literal', isos]], paint: { 'line-color': C.green, 'line-width': 0.9, 'line-opacity': 0.8 } },
      {
        id: 'arcs', type: 'line', source: 'arcs', layout: { 'line-cap': 'round' },
        paint: { 'line-width': 1.2, 'line-gradient': ['interpolate', ['linear'], ['line-progress'], 0, 'rgba(60,196,143,0.12)', 1, 'rgba(60,196,143,0.95)'] },
      },
      // Venues: hollow white rings (where an event took place).
      { id: 'venue-dot', type: 'circle', source: 'places', filter: ['==', ['get', 'kind'], 'venue'], paint: { 'circle-radius': ['case', ['boolean', ['feature-state', 'selected'], false], 6.5, 4.5], 'circle-color': C.ink, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.6 } },
      // Mapped areas: green dots with a soft halo.
      { id: 'area-halo', type: 'circle', source: 'places', filter: ['==', ['get', 'kind'], 'area'], paint: { 'circle-radius': ['case', ['boolean', ['feature-state', 'selected'], false], 16, 11], 'circle-color': C.green, 'circle-opacity': 0.28 } },
      { id: 'area-dot', type: 'circle', source: 'places', filter: ['==', ['get', 'kind'], 'area'], paint: { 'circle-radius': 4.5, 'circle-color': C.green, 'circle-stroke-color': C.ink, 'circle-stroke-width': 1.5 } },
      // Base: the only orange element (pin colour from the logo).
      { id: 'base-halo', type: 'circle', source: 'places', filter: ['==', ['get', 'kind'], 'base'], paint: { 'circle-radius': ['case', ['boolean', ['feature-state', 'selected'], false], 18, 12], 'circle-color': C.pin, 'circle-opacity': 0.22 } },
      { id: 'base-dot', type: 'circle', source: 'places', filter: ['==', ['get', 'kind'], 'base'], paint: { 'circle-radius': 5.5, 'circle-color': C.pin, 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.5 } },
    ],
  } as StyleSpecification;
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}
