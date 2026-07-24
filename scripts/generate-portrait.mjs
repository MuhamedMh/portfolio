import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

// Portrait for about page
const portraitSvg = `<svg width="800" height="1067" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#e5dcca"/>
      <stop offset="100%" style="stop-color:#c8a86a;stop-opacity:0.4"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="50%" y="48%" text-anchor="middle" fill="#000" font-family="Arial,sans-serif" font-size="48" font-weight="300" letter-spacing="6">MOHAMMAD</text>
  <text x="50%" y="55%" text-anchor="middle" fill="#3b3b3b" font-family="Arial,sans-serif" font-size="48" font-weight="300" letter-spacing="6">MAHAMID</text>
  <text x="50%" y="65%" text-anchor="middle" fill="#c8a86a" font-family="Arial,sans-serif" font-size="14" letter-spacing="8">PORTRAIT</text>
</svg>`;

fs.mkdirSync(path.join(publicDir, "about"), { recursive: true });
await sharp(Buffer.from(portraitSvg)).jpeg({ quality: 88 }).toFile(path.join(publicDir, "about", "portrait.jpg"));

console.log("Portrait generated.");
