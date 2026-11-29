// Builds public/geojson/countries-110m.geojson from world-atlas (Natural Earth 1:110m, public domain).
// Runs once; the output is committed so the site has no runtime tile dependency.
import { readFile, writeFile } from 'node:fs/promises';
import { feature } from 'topojson-client';

const topo = JSON.parse(await readFile(new URL('../node_modules/world-atlas/countries-110m.json', import.meta.url)));
const fc = feature(topo, topo.objects.countries);
const round = (c) => (typeof c[0] === 'number' ? [Math.round(c[0] * 100) / 100, Math.round(c[1] * 100) / 100] : c.map(round));
fc.features = fc.features.map((f) => ({ type: 'Feature', id: f.id, properties: { iso: String(f.id), name: f.properties.name }, geometry: { ...f.geometry, coordinates: round(f.geometry.coordinates) } }));
await writeFile(new URL('../public/geojson/countries-110m.geojson', import.meta.url), JSON.stringify(fc));
console.log(`${fc.features.length} countries written`);
