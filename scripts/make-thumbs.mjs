// Generate responsive WebP thumbnails AND lightweight 1200x675 JPEG Open Graph
// social preview cards for every cover in public/covers/.
// Originals (1920x1080 PNG) stay in place; templates serve WebP via srcset and
// social meta tags (og:image / twitter:image) serve /covers/og/<name>.jpg (~90-140 KB)
// so Facebook, X, Threads, Bluesky, and Discord render previews immediately on first paste.
// Output dirs (thumbs/, og/) are gitignored and built on each deploy.
import { readdir, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.dirname(fileURLToPath(import.meta.url)) + '/..';
const srcDir = path.join(root, 'public/covers');
const outDir = path.join(srcDir, 'thumbs');
const ogDir = path.join(srcDir, 'og');
const WIDTHS = [320, 640, 960, 1280];
const QUALITY = 72;

await mkdir(outDir, { recursive: true });
await mkdir(ogDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(png|jpe?g)$/i.test(f));
let made = 0, skipped = 0, ogMade = 0, ogSkipped = 0;
const t0 = Date.now();
for (const f of files) {
  const src = path.join(srcDir, f);
  const base = f.replace(/\.(png|jpe?g)$/i, '');
  const srcTime = (await stat(src)).mtimeMs;
  for (const w of WIDTHS) {
    const out = path.join(outDir, `${base}-${w}.webp`);
    if (existsSync(out) && (await stat(out)).mtimeMs >= srcTime) { skipped++; continue; }
    await sharp(src).resize({ width: w }).webp({ quality: QUALITY }).toFile(out);
    made++;
  }
  const ogOut = path.join(ogDir, `${base}.jpg`);
  if (existsSync(ogOut) && (await stat(ogOut)).mtimeMs >= srcTime) {
    ogSkipped++;
  } else {
    await sharp(src)
      .resize(1200, 675, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 84, mozjpeg: true, progressive: true })
      .toFile(ogOut);
    ogMade++;
  }
}
console.log(
  `thumbs: ${made} written, ${skipped} up-to-date | og-jpg: ${ogMade} written, ${ogSkipped} up-to-date (${files.length} covers, ${((Date.now() - t0) / 1000).toFixed(1)}s)`
);
