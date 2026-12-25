import fs from 'node:fs';
import path from 'node:path';

import sharp from 'sharp';

const CELL = 4;
const RADIUS = 2.4;
const SIZES = { 'public/images': 1700, 'public/images/cards': 900 };

function random(seed) {
  let n = seed;
  return () => (n = (n * 16807) % 2147483647) / 2147483647;
}

function darkness(grey, w, h) {
  const light = Float32Array.from(grey, (v) => v / 255);
  const sorted = Float32Array.from(light).sort();
  const black = sorted[Math.floor(sorted.length * 0.02)];
  const white = sorted[Math.floor(sorted.length * 0.98)];
  const around = (x, y) => {
    let total = 0;
    let count = 0;
    for (let j = Math.max(0, y - 2); j <= Math.min(h - 1, y + 2); j++) {
      for (let i = Math.max(0, x - 2); i <= Math.min(w - 1, x + 2); i++) {
        total += light[j * w + i];
        count++;
      }
    }
    return total / count;
  };
  return light.map((v, i) => {
    const sharpened = v + 0.9 * (v - around(i % w, Math.floor(i / w)));
    const level = Math.min(1, Math.max(0, (sharpened - black) / (white - black)));
    return 0.94 * (1 - level ** 0.62) ** 1.05;
  });
}

function stipple(grey, w, h) {
  const owed = darkness(grey, w, h);
  const next = random(7);
  const width = w * CELL;
  const height = h * CELL;
  const page = Buffer.alloc(width * height, 255);
  const dot = (cx, cy) => {
    for (let y = Math.max(0, Math.floor(cy - RADIUS - 1)); y <= Math.min(height - 1, cy + RADIUS + 1); y++) {
      for (let x = Math.max(0, Math.floor(cx - RADIUS - 1)); x <= Math.min(width - 1, cx + RADIUS + 1); x++) {
        const cover = Math.min(1, Math.max(0, RADIUS + 0.5 - Math.hypot(x + 0.5 - cx, y + 0.5 - cy)));
        page[y * width + x] = Math.min(page[y * width + x], Math.round(255 * (1 - cover)));
      }
    }
  };
  for (let y = 0; y < h; y++) {
    const step = y % 2 ? -1 : 1;
    for (let n = 0; n < w; n++) {
      const x = step > 0 ? n : w - 1 - n;
      const on = owed[y * w + x] > 0.5 + (next() - 0.5) * 0.35;
      const rest = owed[y * w + x] - (on ? 1 : 0);
      for (const [i, j, share] of [[x + step, y, 7], [x - step, y + 1, 3], [x, y + 1, 5], [x + step, y + 1, 1]]) {
        if (i >= 0 && i < w && j < h) owed[j * w + i] += (rest * share) / 16;
      }
      if (on) dot((x + 0.5 + (next() - 0.5) * 0.5) * CELL, (y + 0.5 + (next() - 0.5) * 0.5) * CELL);
    }
  }
  return sharp(page, { raw: { width, height, channels: 1 } }).png({ palette: true, colours: 4, compressionLevel: 9, effort: 10 });
}

async function draw(file, folder, width) {
  const { data, info } = await sharp(path.join('paintings', file))
    .flatten({ background: '#fff' })
    .greyscale()
    .resize({ width: width / CELL })
    .raw()
    .toBuffer({ resolveWithObject: true });
  fs.mkdirSync(folder, { recursive: true });
  await stipple(data, info.width, info.height).toFile(path.join(folder, `${path.parse(file).name}.png`));
}

for (const [folder, width] of Object.entries(SIZES)) {
  const files = fs.readdirSync('paintings').filter((f) => !folder.endsWith('cards') || f.startsWith('work-'));
  await Promise.all(files.map((file) => draw(file, folder, width)));
}
