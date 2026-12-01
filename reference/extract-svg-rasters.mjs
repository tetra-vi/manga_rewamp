// Pulls the largest embedded base64 raster out of an SVG wrapper and writes it as a real image file.
import fs from 'node:fs'; import path from 'node:path';
const [src, out, ...names] = process.argv.slice(2);
for (const n of names) {
  const file = fs.readdirSync(src).find(f => f.startsWith(n + '-') && f.endsWith('.svg'));
  const s = fs.readFileSync(path.join(src, file), 'utf8');
  const ms = [...s.matchAll(/data:image\/(png|jpe?g|webp);base64,([A-Za-z0-9+/=]+)/g)];
  if (!ms.length) { console.log('no raster', n); continue; }
  const m = ms.sort((a, b) => b[2].length - a[2].length)[0];
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  const dest = path.join(out, n.toLowerCase().replace(/_/g, '-') + '.' + ext);
  fs.writeFileSync(dest, Buffer.from(m[2], 'base64'));
  console.log(n, '->', dest, fs.statSync(dest).size);
}
