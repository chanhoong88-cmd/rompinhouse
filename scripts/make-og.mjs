import { stat } from 'node:fs/promises';
import sharp from 'sharp';

const input = 'src/assets/photos/hero-dusk.jpg';
const output = 'public/og.jpg';

await sharp(input)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 76, mozjpeg: true })
  .toFile(output);

const file = await stat(output);
console.log(`Wrote ${output} (${file.size} bytes)`);
