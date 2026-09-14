import { writeFileSync } from "node:fs";
import { join } from "node:path";

import sharp from "sharp";

const outFile = join(process.cwd(), "public", "og-image.png");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fafaf7"/>
  <g fill="none" stroke="#e8eaec" stroke-width="1.5">
    <circle cx="60" cy="100" r="2" fill="#c9cdd3"/>
    <circle cx="120" cy="100" r="2" fill="#c9cdd3"/>
    <circle cx="180" cy="100" r="2" fill="#c9cdd3"/>
    <circle cx="60" cy="160" r="2" fill="#c9cdd3"/>
    <circle cx="120" cy="160" r="2" fill="#c9cdd3"/>
    <circle cx="180" cy="160" r="2" fill="#c9cdd3"/>
  </g>
  <rect x="120" y="120" width="4" height="56" fill="#1a47e6"/>
  <text x="140" y="142" font-family="'Courier New', monospace" font-size="24" letter-spacing="4" fill="#6b7076">STUDENT · DEVELOPER · CODER</text>
  <text x="460" y="410" font-family="Georgia, serif" font-size="84" font-weight="600" fill="#101216">Yash Kashti</text>
  <text x="464" y="450" font-family="'Courier New', monospace" font-size="26" letter-spacing="2" fill="#6b7076">computer science, web apps, and detail</text>
  <rect x="460" y="480" width="120" height="2" fill="#c9cdd3"/>
  <text x="460" y="530" font-family="'Courier New', monospace" font-size="22" letter-spacing="1" fill="#1a47e6">yashkashti.me</text>
</svg>`;

const png = await sharp(Buffer.from(svg))
  .png()
  .toBuffer();

writeFileSync(outFile, png);
console.log(`og-image.png written: ${outFile}`);