import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_DIR = path.resolve(process.cwd(), 'public/assets/images');

async function optimize() {
  const files = await readdir(IMAGES_DIR);
  const jpgs = files.filter((f) => f.endsWith('.jpg'));

  let totalOriginal = 0;
  let totalWebp = 0;
  let totalAvif = 0;

  for (const file of jpgs) {
    const base = file.replace(/\.jpg$/i, '');
    const inputPath = path.join(IMAGES_DIR, file);
    const outWebpFull = path.join(IMAGES_DIR, `${base}.webp`);
    const outWebp800 = path.join(IMAGES_DIR, `${base}-800.webp`);
    const outAvifFull = path.join(IMAGES_DIR, `${base}.avif`);
    const outAvif800 = path.join(IMAGES_DIR, `${base}-800.avif`);

    const origStat = await stat(inputPath);
    totalOriginal += origStat.size;

    const meta = await sharp(inputPath).metadata();

    await sharp(inputPath).webp({ quality: 80, effort: 5 }).toFile(outWebpFull);
    await sharp(inputPath)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(outWebp800);

    await sharp(inputPath).avif({ quality: 58, effort: 4 }).toFile(outAvifFull);
    await sharp(inputPath)
      .resize({ width: 800, withoutEnlargement: true })
      .avif({ quality: 55, effort: 4 })
      .toFile(outAvif800);

    const webpStat = await stat(outWebpFull);
    const avifStat = await stat(outAvifFull);
    totalWebp += webpStat.size;
    totalAvif += avifStat.size;

    console.log(
      `${file}: ${(origStat.size / 1024).toFixed(1)} KB (${meta.width}x${meta.height}) -> ` +
        `WebP ${(webpStat.size / 1024).toFixed(1)} KB | AVIF ${(avifStat.size / 1024).toFixed(1)} KB`
    );
  }

  console.log(
    `Total JPEG: ${(totalOriginal / 1024).toFixed(1)} KB -> WebP: ${(totalWebp / 1024).toFixed(1)} KB | AVIF: ${(totalAvif / 1024).toFixed(1)} KB`
  );
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});
