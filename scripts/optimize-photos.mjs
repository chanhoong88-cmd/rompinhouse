import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const photos = [
  'hero-dusk',
  'misty-morning',
  'reading-nook',
  'breakfast-table',
  'breakfast-plate',
  'fruit-window',
  'kitchen-counter',
  'h-hero',
  'h-house',
  'h-kitchen',
  'h-reading',
  'h-window',
  'h-living',
  'h-mist',
  'h-breakfast',
  'h-dining',
  'h-accel',
  'bedroom-king',
  'bedroom-twin',
];

// pv34: the two bedroom photos are portrait; crop each to 4:5 (centred) and save one 800px WebP to stay within the file budget.
const bedroomPhotos = new Set(['bedroom-king', 'bedroom-twin']);
// pv34: h-dining ships only its 1120px file, freeing one file for the bedroom photos.
const singleWidth = { 'h-dining': 1120 };

const addedPhotos = new Set(['h-hero','h-house','h-kitchen','h-reading','h-window','h-living','h-mist','h-breakfast','h-dining','h-accel']);

await mkdir('public/photos', { recursive: true });
const manifest = {};

for (const id of photos) {
  const input = sharp(`src/assets/photos/${id}.jpg`).rotate();
  const meta = await input.metadata();
  const added = addedPhotos.has(id);
  if (bedroomPhotos.has(id)) {
    const cropH = Math.round(meta.width * 5 / 4);
    const top = Math.round((meta.height - cropH) / 2);
    await sharp(`src/assets/photos/${id}.jpg`)
      .rotate()
      .extract({ left: 0, top, width: meta.width, height: cropH })
      .resize({ width: 800 })
      .webp({ quality: 56 })
      .toFile(`public/photos/${id}-800.webp`);
    manifest[id] = { width: 800, height: 1000, widths: [800] };
    console.log(id, '800');
    continue;
  }
  const full = Math.min(added ? 1400 : 1600, meta.width);
  let widths = [...new Set([Math.min(800, full), full])];
  if (singleWidth[id]) widths = [singleWidth[id]];
  for (const width of widths) {
    await sharp(`src/assets/photos/${id}.jpg`)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: added ? 56 : 64 })
      .toFile(`public/photos/${id}-${width}.webp`);
  }
  manifest[id] = { width: meta.width, height: meta.height, widths };
  console.log(id, widths.join(', '));
}

await writeFile('src/content/photo-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
