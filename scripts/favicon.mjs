import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publicDir = join(root, 'public');

const VOID = '#000000';
const CHALK = '#f4f1ed';
const SIGNAL = '#f5a344';

// Archivo Bold "A" in font units (1000/em, y up) and the navbar's four-point star.
const A_PATH =
  'M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394.5 450.5Q389 466 383 485Q377 504 371.5 522.5Q366 541 361 556H355Q350 537 342 511.5Q334 486 326 462.5Q318 439 313 424Z';
const STAR_PATH = 'M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z';

// The collapsed navbar mark: the A inside a tilted orbit, the star on the orbit's near side.
// Built in font units around the orbit centre; the far half of the ring passes behind the A.
const RX = 560;
const RY = 170;
const TILT = -14;
const STAR = 300;
const STAR_AT = 150; // degrees along the orbit, measured from its right end (clockwise, y down)
const rad = (STAR_AT * Math.PI) / 180;
const sx = RX * Math.cos(rad);
const sy = RY * Math.sin(rad);
const k = 56 / (RX * 2 + 60);

const ring = (half) => `<g clip-path="url(#${half})"><ellipse rx="${RX}" ry="${RY}" fill="none" stroke="${CHALK}" stroke-opacity="0.75" stroke-width="44"/></g>`;

const svg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <clipPath id="far"><rect x="-2000" y="-2000" width="4000" height="2000"/></clipPath>
    <clipPath id="near"><rect x="-2000" y="0" width="4000" height="2000"/></clipPath>
  </defs>
  <rect width="64" height="64" fill="${VOID}"/>
  <g transform="translate(32 33) scale(${k.toFixed(5)})">
    <g transform="rotate(${TILT})">${ring('far')}</g>
    <path d="${A_PATH}" transform="translate(-362 330) scale(1 -1)" fill="${CHALK}"/>
    <g transform="rotate(${TILT})">
      ${ring('near')}
      <path d="${STAR_PATH}" transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${-TILT}) translate(${-STAR / 2} ${-STAR / 2}) scale(${STAR / 24})" fill="${SIGNAL}"/>
    </g>
  </g>
</svg>`;

const png = (size) => sharp(Buffer.from(svg(size))).png({ compressionLevel: 9 });

const buildIco = (entries) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  let offset = 6 + entries.length * 16;
  const directory = [];

  for (const { size, data } of entries) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    directory.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...directory, ...entries.map((e) => e.data)]);
};

const PNG_TARGETS = [
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['android-chrome-192x192.png', 192],
  ['android-chrome-512x512.png', 512],
];

const run = async () => {
  for (const [name, size] of PNG_TARGETS) {
    await png(size).toFile(join(publicDir, name));
    console.log(`  favicon  ${name} (${size}x${size})`);
  }

  const icoSizes = [16, 32, 48];
  const entries = await Promise.all(
    icoSizes.map(async (size) => ({ size, data: await png(size).toBuffer() }))
  );
  await writeFile(join(publicDir, 'favicon.ico'), buildIco(entries));
  console.log(`  favicon  favicon.ico (${icoSizes.join(', ')})`);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
