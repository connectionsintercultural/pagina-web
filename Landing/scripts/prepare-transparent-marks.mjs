import sharp from 'sharp';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function transparentMark(source, matte) {
  const image = sharp(source);
  if (matte === 'dark') image.extract({ left: 108, top: 96, width: 206, height: 240 });
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = data.subarray(i, i + 3);
    if (matte === 'white') {
      const white = Math.min(r, g, b);
      if (white === 255) { data[i + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) data[i + c] = Math.round((data[i + c] - white) * 255 / (255 - white));
      data[i + 3] = Math.round(data[i + 3] * (255 - white) / 255);
    } else {
      const signal = matte === 'green' ? r : Math.max(r, g);
      data[i + 3] = Math.round(Math.min(1, Math.max(0, (signal - 45) / 185)) * data[i + 3]);
      if (matte === 'green' && r > 170 && b < 100) continue;
      const ink = matte === 'green' ? [0, 115, 49] : [15, 24, 65];
      data.set(ink, i);
    }
  }
  return sharp(data, { raw: info }).trim();
}

export const allyMarks = [
  ['comfacesar', 'LOGO COMFACESAR.png'],
  ['campusland', 'LOGO CAMPUSLAND.jpg', 'dark'],
  ['alcaldia-el-copey', 'Alcaldia el Copey Cesar.png', 'green'],
  ['camara-valledupar', 'Logo OBS CCV.png', 'white'],
];
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

export async function prepareMarks(symbol, asset) {
  await Promise.all(allyMarks.map(async ([name, file, matte]) => {
    const source = resolve('../DOCS/LOGOS', file);
    const image = matte ? await transparentMark(source, matte) : sharp(source).trim();
    await image.resize(248, 108, { fit: 'contain', background: transparent })
      .webp({ lossless: true }).toFile(asset('partners', name + '.webp'));
  }));
  const icon = await transparentMark(symbol, 'white');
  await icon.resize(64, 64, { fit: 'contain', background: transparent })
    .png().toFile(asset('brand', 'fic-favicon.png'));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const symbol = process.argv[2];
  if (!symbol) throw new Error('Provide the original FIC symbol as a PNG.');
  await prepareMarks(symbol, (dir, name) => resolve('apps/web/public/images', dir, name));
}
