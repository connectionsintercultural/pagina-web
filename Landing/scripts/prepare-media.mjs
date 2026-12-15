import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const [heroSource, logoSource, workshopSource] = process.argv.slice(2);
if (!heroSource || !logoSource || !workshopSource) {
  throw new Error('Usage: node scripts/prepare-media.mjs <editorial-source> <cover-artwork> <workshop-photo>');
}

const publicImages = resolve('apps/web/public/images');
const paths = Object.fromEntries(['brand', 'editorial', 'formacion'].map(name => [name, resolve(publicImages, name)]));
await Promise.all(Object.values(paths).map(path => mkdir(path, { recursive: true })));

const logo = await sharp(logoSource).webp({ lossless: true }).toFile(resolve(paths.brand, 'intercultural-connections-2027.webp'));
const socialLogo = await sharp(logoSource).resize({ width: 860 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
  .composite([{ input: socialLogo, gravity: 'center' }])
  .png({ palette: true })
  .toFile(resolve(paths.brand, 'social-2027.png'));

await Promise.all([600, 1120].flatMap(width => {
  const resized = sharp(heroSource).resize(width, width * 5 / 4, { fit: 'cover' });
  return [
    resized.clone().avif({ quality: 47, effort: 6 }).toFile(resolve(paths.editorial, `diseno-de-proyectos-${width}.avif`)),
    resized.webp({ quality: 77 }).toFile(resolve(paths.editorial, `diseno-de-proyectos-${width}.webp`)),
  ];
}));

const workshop = sharp(workshopSource).extract({ left: 132, top: 620, width: 720, height: 540 });
await Promise.all([480, 720].map(width =>
  workshop.clone().resize({ width }).webp({ quality: 78 })
    .toFile(resolve(paths.formacion, `detalle-taller-colaborativo-${width}.webp`)),
));

console.log('Cover artwork dimensions:', logo.width, logo.height);
