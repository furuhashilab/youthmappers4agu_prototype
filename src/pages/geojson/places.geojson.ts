import type { APIRoute } from 'astro';
import { places } from '../../lib/places';

// Published (verified) activity places as a downloadable GeoJSON file.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ type: 'FeatureCollection', features: places }), { headers: { 'Content-Type': 'application/geo+json' } });
