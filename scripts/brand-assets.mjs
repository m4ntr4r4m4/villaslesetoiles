import sharp from "sharp";
import path from "node:path";

const NIGHT = "#14120d";
const BRASS = "#c2a06a";

// Five-pointed star outline, centred in a 512 box.
const star = (size, stroke) => {
  const cx = 256, cy = 262, R = 150, r = R * 0.382;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
    <rect width="512" height="512" fill="${NIGHT}"/>
    <polygon points="${pts.join(" ")}" fill="none" stroke="${BRASS}" stroke-width="${stroke}" stroke-linejoin="round"/>
  </svg>`);
};

const root = process.cwd();
await sharp(star(256, 14)).png({ palette: true, compressionLevel: 9 }).toFile(path.join(root, "src/app/icon.png"));
await sharp(star(180, 22)).png({ palette: true, compressionLevel: 9 }).toFile(path.join(root, "src/app/apple-icon.png"));
console.log("icons written");

// Open Graph card: the Marrakech pool, darkened, with the wordmark.
const HERO = path.join(root, "public/photos/marrakech/03.jpg");
const base = await sharp(HERO).resize(1200, 630, { fit: "cover", position: "centre" }).toBuffer();
const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0%" stop-color="#14120d" stop-opacity="0.86"/>
    <stop offset="65%" stop-color="#14120d" stop-opacity="0.20"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="72" y="500" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif"
        font-size="70" font-weight="300" letter-spacing="14">VILLAS LES ÉTOILES</text>
  <text x="76" y="552" fill="${BRASS}" font-family="Helvetica, Arial, sans-serif"
        font-size="23" letter-spacing="7">LOCATION DE PROPRIÉTÉS DE LUXE</text>
</svg>`);
await sharp(base).composite([{ input: overlay }]).jpeg({ quality: 86 })
  .toFile(path.join(root, "public/opengraph.jpg"));
console.log("opengraph.jpg written");
