import { promises as fs } from "node:fs";
import { join } from "node:path";

import sharp from "sharp";

const imgDir = join(process.cwd(), "assets", "img");

const targets = [
  "SQL HackerRank Intermediate.png",
  "spoken_tut.png",
  "Python Spoken Tutorial.png",
  "Python Intermediate Datacamp.png",
];

for (const file of targets) {
  const input = join(imgDir, file);
  const output = join(imgDir, file.replace(/\.(jpe?g|png)$/i, ".webp"));
  const meta = await sharp(input).metadata();
  const width = Math.min(meta.width ?? 1200, 1200);

  const { size } = await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);

  const inputSize = (await fs.stat(input)).size;

  console.log(
    `${file}: ${meta.width}x${meta.height} -> ${(size / 1024).toFixed(0)}KB` +
      ` (was ${(inputSize / 1024).toFixed(0)}KB, saved ${(
        (1 - size / inputSize) *
        100
      ).toFixed(0)}%)`,
  );
}