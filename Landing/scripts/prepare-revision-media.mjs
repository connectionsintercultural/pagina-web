import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { prepareMarks } from './prepare-transparent-marks.mjs';

const [workshop, symbol] = process.argv.slice(2);
if (!workshop || !symbol) throw new Error('Usage: node scripts/prepare-revision-media.mjs <hero image> <FIC symbol>');

const publicImages = resolve('apps/web/public/images');
const asset = (directory, name) => resolve(publicImages, directory, name);
await mkdir(asset('partners', ''), { recursive: true });

const portrait = sharp(workshop).extract({ left: 490, top: 28, width: 1000, height: 996 });
const desktop = sharp(workshop).extract({ left: 0, top: 0, width: 1536, height: 960 });
const variants = [
  [desktop, 'alianzas-territoriales-960', 960, 600],
  [desktop, 'alianzas-territoriales-1536', 1536, 960],
  [portrait, 'alianzas-territoriales-mobile-540', 540, 626],
  [portrait, 'alianzas-territoriales-mobile-800', 800, 928],
];

await Promise.all([
  ...variants.flatMap(([source, name, width, height]) => {
    const resized = source.clone().resize(width, height, { position: 'centre' });
    return [
      resized.clone().avif({ quality: 46, effort: 6 }).toFile(asset('editorial', name + '.avif')),
      resized.webp({ quality: 76 }).toFile(asset('editorial', name + '.webp')),
    ];
  }),
  prepareMarks(symbol, asset),
]);
