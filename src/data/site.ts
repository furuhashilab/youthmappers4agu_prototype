// Site-wide settings. Edit here — not in components — when names, links or SNS change.
export const site = {
  name: 'YouthMappers AGU',
  nameJa: '青山学院大学ユースマッパーズ',
  description:
    'YouthMappers AGUは、青山学院大学 相模原キャンパスを拠点とするYouthMappersの支部です。2019年11月から、OpenStreetMapを使った人道支援・災害支援マッピング、マッパソン、国際交流に取り組んでいます。',
  founded: '2019年11月',
  // Prototype: keep search engines away until the official launch.
  noindex: true,
  // The chapter base (name + coordinates) lives in src/data/places.geojson (kind: "base").
};

export const nav = [
  { href: 'about/', label: 'About' },
  { href: 'activities/', label: 'Activities' },
  { href: 'impact/', label: 'Impact' },
  { href: 'news/', label: 'News' },
  { href: 'resources/', label: 'Resources' },
  { href: 'contact/', label: 'Contact' },
];

// Accounts that have been published by the chapter. Whether anyone currently answers
// messages is NOT confirmed (see REVIEW_RESPONSE.md ID02), so the UI must not present them
// as an active inquiry desk. Set `inboxConfirmed` to a date string once a member confirms.
export const social = [
  { id: 'instagram', label: 'Instagram', handle: '@youthmappers4agu', href: 'https://www.instagram.com/youthmappers4agu/', publishedOn: 'SotM2020 ポスター', note: '2026年6月に投稿の再開が報告されています', inboxConfirmed: null as string | null },
  { id: 'x', label: 'X', handle: '@youthmappers4a1', href: 'https://x.com/youthmappers4a1', publishedOn: '旧公式サイト', note: '', inboxConfirmed: null as string | null },
  { id: 'facebook', label: 'Facebook', handle: 'youthmappers4agu', href: 'https://www.facebook.com/youthmappers4agu/', publishedOn: '旧公式サイト', note: '', inboxConfirmed: null as string | null },
];

// Official e-mail address: none published yet. Set a string here once confirmed and it
// appears on Contact automatically.
export const email: string | null = null;

export const external = {
  youthmappers: 'https://www.youthmappers.org/',
  osm: 'https://www.openstreetmap.org/',
  agu: 'https://www.aoyama.ac.jp/',
  medium: 'https://medium.com/furuhashilab',
  repo: 'https://github.com/furuhashilab/youthmappers4agu', // archive of the old site & documents
  prototypeRepo: 'https://github.com/furuhashilab/youthmappers4agu_prototype',
  // Website bug reports / improvement ideas for THIS prototype only — not a general inquiry channel.
  siteIssues: 'https://github.com/furuhashilab/youthmappers4agu_prototype/issues',
  mediumArchive: 'https://furuhashilab.github.io/MediumArchive4furuhashilab/',
  youthmappersJoin: 'https://www.youthmappers.org/',
  currentSite: 'https://furuhashilab.github.io/youthmappers4agu/',
};
