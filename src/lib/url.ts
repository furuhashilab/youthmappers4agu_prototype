// Prefixes the GitHub Pages base path to internal links ("about/" -> "/youthmappers4agu_prototype/about/").
// External URLs, mailto: and #hash pass through unchanged.
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

export function url(path = ''): string {
  if (/^([a-z]+:|#)/i.test(path)) return path;
  return BASE + path.replace(/^\//, '');
}

export const isExternal = (href: string) => /^https?:/i.test(href);

export function formatDate(d: Date, label?: string) {
  return label ?? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
