// Loads MapLibre on demand (keeps it out of the initial page JS) and points it at
// a Vite-bundled module worker so it works under the GitHub Pages sub-path.
// The stylesheet is added at runtime via its URL: a static/dynamic CSS import would be
// hoisted into <head> by Astro and block the first render of every page.
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import cssUrl from 'maplibre-gl/dist/maplibre-gl.css?url';

function loadCss() {
  if (document.querySelector('link[data-maplibre-css]')) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: cssUrl });
    l.dataset.maplibreCss = '';
    l.onload = l.onerror = () => resolve();
    document.head.append(l);
  });
}

export async function loadMapLibre() {
  const [lib] = await Promise.all([import('maplibre-gl'), loadCss()]);
  lib.setWorkerUrl(workerUrl);
  return lib;
}
