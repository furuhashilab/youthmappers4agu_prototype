// Reads src/data/places.geojson and returns only verified places.
// Pages and components must use this instead of importing the GeoJSON directly.
import raw from '../data/places.geojson?raw';
import type { Place } from '../scripts/map-style';

const all = JSON.parse(raw).features as (Place & { properties: { status?: string } })[];
export const places: Place[] = all.filter((f) => f.properties.status === 'verified');
export const placeById = (id: string) => places.find((p) => p.properties.id === id);
