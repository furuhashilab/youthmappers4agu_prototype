// Loads MapLibre on demand (keeps it out of the initial page JS) and points it at
// a Vite-bundled module worker so it works under the GitHub Pages sub-path.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

export async function loadMapLibre() {
  const [lib] = await Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')]);
  lib.setWorkerUrl(workerUrl);
  return lib;
}
