// Site-wide settings. Edit here — not in components — when names, links or SNS change.
export const site = {
  name: 'YouthMappers AGU',
  nameJa: '青山学院大学ユースマッパーズ',
  description:
    'YouthMappers AGUは、青山学院大学のYouthMappers支部です。OpenStreetMapを使った人道支援マッピング、翻訳、教育活動を2019年11月から続けています。',
  founded: '2019年11月',
  // Prototype: keep search engines away until the official launch.
  noindex: true,
  // Map pin for the chapter base (TODO: confirm campus — see places.geojson).
  base: { label: 'Aoyama Gakuin University', lat: 35.5665, lng: 139.4034 },
};

export const nav = [
  { href: 'about/', label: 'About' },
  { href: 'activities/', label: 'Activities' },
  { href: 'impact/', label: 'Impact' },
  { href: 'news/', label: 'News' },
  { href: 'resources/', label: 'Resources' },
  { href: 'contact/', label: 'Contact' },
];

// Official accounts: X / Facebook are linked from the current site, Instagram is printed on
// the SotM2020 poster. Whether each is still monitored is NOT verified yet (TODO in
// IMPLEMENTATION_REPORT.md). `contact: true` = shown as a way to reach the chapter.
export const social = [
  { id: 'instagram', label: 'Instagram', handle: '@youthmappers4agu', href: 'https://www.instagram.com/youthmappers4agu/', contact: true },
  { id: 'x', label: 'X', handle: '@youthmappers4a1', href: 'https://x.com/youthmappers4a1', contact: true },
  { id: 'facebook', label: 'Facebook', handle: 'youthmappers4agu', href: 'https://www.facebook.com/youthmappers4agu/', contact: true },
  { id: 'github', label: 'GitHub', handle: 'furuhashilab/youthmappers4agu', href: 'https://github.com/furuhashilab/youthmappers4agu', contact: false },
];

// Official e-mail address: none published yet. Set a string here once confirmed and it
// appears on Contact automatically.
export const email: string | null = null;

export const external = {
  youthmappers: 'https://www.youthmappers.org/',
  osm: 'https://www.openstreetmap.org/',
  agu: 'https://www.aoyama.ac.jp/',
  medium: 'https://medium.com/furuhashilab',
  repo: 'https://github.com/furuhashilab/youthmappers4agu',
  // Website bug reports / improvement ideas only — not a general inquiry channel.
  siteIssues: 'https://github.com/furuhashilab/youthmappers4agu/issues',
  currentSite: 'https://furuhashilab.github.io/youthmappers4agu/',
};
