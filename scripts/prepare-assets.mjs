// One-off helper: copies and optimises assets from a local clone of
// furuhashilab/youthmappers4agu. Usage: node scripts/prepare-assets.mjs <path-to-clone>
// The clone is only read; nothing is written back to it.
import sharp from 'sharp';
import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) { console.error('usage: node scripts/prepare-assets.mjs <clone>'); process.exit(1); }
const out = (p) => join(process.cwd(), p);
await mkdir(out('public/logos'), { recursive: true });

// Symbol only (pin + people + globe) cropped from the 2019 logo, transparent.
// sharp applies trim() before extract() in one pipeline, so crop first, then trim.
const symbolRaw = await sharp(join(src, 'img/youthmappersagu_logo2019.png'))
  .extract({ left: 728, top: 120, width: 400, height: 480 }).png().toBuffer();
const symbol = await sharp(symbolRaw).trim().png().toBuffer();
await sharp(symbol).toFile(out('public/logos/agu-symbol.png'));
await sharp(symbol).resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toFile(out('public/favicon.png'));
await sharp(join(src, 'img/youthmappersagu_logo2019.png')).trim().resize({ width: 960 })
  .toFile(out('public/logos/agu-logo-2019.png'));

// Photos & poster go to src/assets so Astro can generate responsive variants.
await copyFile(join(src, 'photo/YouthMappersAGU_groupphoto2019a_w1280.jpg'), out('src/assets/photos/groupphoto-2019.jpg'));
await sharp(join(src, 'docs/posters/SotM2020poster_YouthMappersAGU.jpeg')).resize({ width: 1600 }).jpeg({ quality: 82 })
  .toFile(out('src/assets/photos/sotm2020-poster.jpg'));
await copyFile(join(src, 'docs/posters/SotM2020poster_YouthMappersAGU.pdf'), out('public/documents/SotM2020poster_YouthMappersAGU.pdf'));

// OGP image: logo on white, 1200x630
const logo = await sharp(join(src, 'img/youthmappersagu_logo2019.png')).trim().resize({ width: 760 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([{ input: logo, gravity: 'center' }]).jpeg({ quality: 88 }).toFile(out('public/images/ogp.jpg'));
console.log('assets prepared');
