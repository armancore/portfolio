import { stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicDir = join(root, 'public');

const SOURCE = join(publicDir, 'profile.webp');

const TARGETS = [
  ['profile-320.avif', 320],
  ['profile-480.avif', 480],
  ['profile-640.avif', 640],
  ['profile-768.avif', 768],
  ['profile-960.avif', 960],
  ['profile-640.webp', 640],
  ['profile-960.webp', 960],
];

const main = async () => {
  // ctime, because a photo copied into place can keep an old mtime.
  const { ctimeMs: sourceChanged } = await stat(SOURCE);

  for (const [name, width] of TARGETS) {
    const target = join(publicDir, name);
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= sourceChanged) {
      console.log(`  images    -> public/${name} (cached)`);
      continue;
    }

    const image = sharp(SOURCE).resize({ width, withoutEnlargement: true });
    await (name.endsWith('.avif') ? image.avif({ quality: 55, effort: 4 }) : image.webp({ quality: 85 })).toFile(target);

    const { size } = await stat(target);
    console.log(`  images    -> public/${name} (${(size / 1024).toFixed(1)} kB)`);
  }
};

main().catch((error) => {
  console.error('\nImage generation failed:\n', error);
  process.exit(1);
});
