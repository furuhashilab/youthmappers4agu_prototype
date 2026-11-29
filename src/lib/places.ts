// Reads and validates src/data/places.geojson. Only `status: "verified"` features are exported.
// Pages and components must use this module instead of importing the GeoJSON directly.
import raw from '../data/places.geojson?raw';
import { z } from 'astro/zod';

const Props = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(['verified', 'unverified']),
  kind: z.enum(['base', 'venue', 'area']),
  precision: z.enum(['exact', 'representative', 'country']),
  name: z.string(),
  nameEn: z.string(),
  region: z.string(),
  iso: z.array(z.string()).optional(),
  note: z.string().optional(),
  source: z.string(),
  coordSource: z.string().optional(),
  checkedAt: z.string().optional(),
  todo: z.string().optional(),
});
const Feature = z.object({
  type: z.literal('Feature'),
  geometry: z.object({ type: z.literal('Point'), coordinates: z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]) }),
  properties: Props,
});
const Collection = z.object({ type: z.literal('FeatureCollection'), features: z.array(Feature) });

export type Place = z.infer<typeof Feature>;
export type PlaceKind = Place['properties']['kind'];

const parsed = Collection.parse(JSON.parse(raw)); // fails the build on malformed data
const ids = new Set<string>();
for (const f of parsed.features) {
  if (ids.has(f.properties.id)) throw new Error(`places.geojson: duplicate id "${f.properties.id}"`);
  ids.add(f.properties.id);
  if (f.properties.precision === 'country' && !f.properties.iso?.length) throw new Error(`places.geojson: "${f.properties.id}" has precision "country" but no iso`);
}
const bases = parsed.features.filter((f) => f.properties.status === 'verified' && f.properties.kind === 'base');
if (bases.length !== 1) throw new Error('places.geojson: exactly one verified "base" feature is required');

export const places: Place[] = parsed.features.filter((f) => f.properties.status === 'verified');
export const base: Place = bases[0];
export const placeById = (id: string) => places.find((p) => p.properties.id === id);
export const kindLabel: Record<PlaceKind, string> = { base: '活動拠点', venue: 'イベント開催地', area: 'マッピングの対象地域' };
export const precisionLabel = (p: Place) =>
  p.properties.precision === 'country' ? '国単位の表示' : p.properties.precision === 'representative' ? '代表地点' : '所在地';

export function formatCoord(p: Place) {
  const [lng, lat] = p.geometry.coordinates;
  return `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'W'}`;
}
