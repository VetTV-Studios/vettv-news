#!/usr/bin/env node
/**
 * VetTV News — Pure Node.js Broadcast Header Cover Generator (1920x1080 PNG)
 *
 * Uses `sharp` (already installed in this repo; zero Python/Pillow needed).
 * Composes a real photograph into a broadcast-grade VetTV News header cover
 * with safe-zone headline typography (never clips at 16:9), color-coded desk pill,
 * optional badge (BREAKING, LEAK, OPINION, EXCLUSIVE, UNVERIFIED), VetTV watermark,
 * and subtle photo attribution credit.
 *
 * Usage:
 *   node scripts/make-cover.mjs \
 *     --slug "my-story-slug" \
 *     --image "tmp/photo.jpg" \
 *     --headline "Short Crisp Headline for Cover" \
 *     --category "politics" \
 *     --credit "Photo: Architect of the Capitol / Wikimedia Commons (Public Domain)" \
 *     [--badge BREAKING] \
 *     [--out "public/covers/my-story-slug.png"]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DESK_META = {
  news: { label: 'LATEST NEWS', color: '#7c1d9e' },
  national: { label: 'NATIONAL', color: '#b91c1c' },
  politics: { label: 'POLITICS', color: '#1d4ed8' },
  world: { label: 'WORLD', color: '#0f766e' },
  business: { label: 'BUSINESS', color: '#b45309' },
  tech: { label: 'TECH', color: '#6d28d9' },
  gaming: { label: 'GAMING', color: '#be185d' },
  sports: { label: 'SPORTS', color: '#15803d' },
  entertainment: { label: 'ENTERTAINMENT', color: '#a21caf' },
  food: { label: 'FOOD & RECIPES', color: '#c2410c' },
  handhelds: { label: 'HANDHELDS', color: '#0284c7' },
  windows: { label: 'WINDOWS', color: '#0369a1' },
  'linux-steamos': { label: 'LINUX & STEAMOS', color: '#0e7490' },
  macos: { label: 'MACOS', color: '#475569' },
  'open-nt': { label: 'OPEN NT', color: '#4f46e5' },
  deals: { label: 'DEALS', color: '#047857' },
  projects: { label: 'PROJECTS', color: '#7e22ce' },
};

const BADGE_COLORS = {
  BREAKING: '#dc2626',
  EXCLUSIVE: '#7c1d9e',
  LEAK: '#d97706',
  UNVERIFIED: '#b45309',
  OPINION: '#4338ca',
  REVIEW: '#be185d',
  GUIDE: '#0284c7',
  RECIPE: '#c2410c',
};

function escXml(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapHeadline(text, maxCharsPerLine = 34, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) {
        // Put remaining words on last line and truncate cleanly if huge
        const idx = words.indexOf(w);
        const rest = words.slice(idx).join(' ');
        current = rest.length > maxCharsPerLine + 4 ? rest.slice(0, maxCharsPerLine + 1).trimEnd() + '…' : rest;
        break;
      }
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

export async function generateCover({
  slug,
  image,
  headline,
  category = 'news',
  credit = '',
  badge = '',
  outPath = '',
  position = 'attention',
}) {
  if (!image) throw new Error('--image is required');
  if (!slug && !outPath) throw new Error('--slug or --out is required');

  const W = 1920;
  const H = 1080;
  const desk = DESK_META[category] || { label: String(category).toUpperCase(), color: '#7c1d9e' };
  const dest = outPath || path.join(ROOT, 'public', 'covers', `${slug}.png`);

  // 1. Smart-crop real photo to 1920x1080 (attention strategy preserves faces/subjects)
  const resizePos = ['top', 'center', 'bottom', 'left', 'right'].includes(position)
    ? position
    : sharp.strategy.attention;

  const basePhoto = await sharp(image)
    .rotate()
    .resize(W, H, { fit: 'cover', position: resizePos })
    .png()
    .toBuffer();

  // 2. Load VetTV watermark PNG if available
  const watermarkPath = path.join(ROOT, 'public', 'art', 'watermark_150x150.png');
  let watermarkBuf = null;
  try {
    await fs.access(watermarkPath);
    watermarkBuf = await sharp(watermarkPath).resize(74, 74).png().toBuffer();
  } catch {
    watermarkBuf = null;
  }

  // 3. Build crisp broadcast SVG overlay (safe margins: 88px horizontal, 68px vertical)
  const lines = wrapHeadline(headline || slug.replace(/-/g, ' '), 34, 3);
  const fontSize = lines.length >= 3 ? 64 : lines.length === 2 ? 74 : 82;
  const lineHeight = Math.round(fontSize * 1.15);
  const bottomAnchor = H - 108;
  const firstLineY = bottomAnchor - (lines.length - 1) * lineHeight;
  const pillY = firstLineY - fontSize - 52;

  const deskPillW = Math.max(180, desk.label.length * 18 + 54);
  const badgeUpper = badge ? String(badge).toUpperCase().trim() : '';
  const badgeColor = BADGE_COLORS[badgeUpper] || '#dc2626';
  const badgeW = badgeUpper ? Math.max(150, badgeUpper.length * 18 + 48) : 0;

  const headlineSvg = lines
    .map(
      (line, idx) =>
        `<text x="92" y="${firstLineY + idx * lineHeight}" fill="#ffffff" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="900" letter-spacing="-1.2" filter="url(#txtShadow)">${escXml(line)}</text>`
    )
    .join('\n');

  const creditClean = credit ? credit.slice(0, 110) : 'VetTV News Network';

  const overlaySvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bottomGrad" x1="0" y1="0.28" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b0414" stop-opacity="0"/>
      <stop offset="52%" stop-color="#0b0414" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="#0b0414" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="topGrad" x1="0" y1="0" x2="0" y2="0.24">
      <stop offset="0%" stop-color="#0b0414" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0b0414" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ff2eb6"/>
      <stop offset="55%" stop-color="${desk.color}"/>
      <stop offset="100%" stop-color="#22e6ff"/>
    </linearGradient>
    <filter id="txtShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000000" flood-opacity="0.75"/>
    </filter>
  </defs>

  <!-- Scrims preserving photo clarity in upper/middle frame -->
  <rect width="${W}" height="${H}" fill="url(#topGrad)"/>
  <rect width="${W}" height="${H}" fill="url(#bottomGrad)"/>

  <!-- Top-left VetTV News broadcast bug -->
  <rect x="88" y="54" width="${watermarkBuf ? 330 : 250}" height="78" rx="10" fill="#0f051a" fill-opacity="0.82" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5"/>
  <text x="${watermarkBuf ? 176 : 114}" y="102" fill="#ffffff" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="34" font-weight="900" letter-spacing="0.5">VetTV <tspan fill="#22e6ff">NEWS</tspan></text>

  <!-- Desk Pill + Optional Badge -->
  <rect x="92" y="${pillY}" width="${deskPillW}" height="46" rx="6" fill="${desk.color}"/>
  <text x="${92 + deskPillW / 2}" y="${pillY + 31}" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="22" font-weight="900" letter-spacing="2.2">${escXml(desk.label)}</text>

  ${badgeUpper ? `
  <rect x="${92 + deskPillW + 16}" y="${pillY}" width="${badgeW}" height="46" rx="6" fill="${badgeColor}"/>
  <text x="${92 + deskPillW + 16 + badgeW / 2}" y="${pillY + 31}" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="22" font-weight="900" letter-spacing="2.2">${escXml(badgeUpper)}</text>
  ` : ''}

  <!-- Headline -->
  ${headlineSvg}

  <!-- Bottom broadcast accent rule & photo credit -->
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="url(#accentBar)"/>
  <text x="92" y="${H - 38}" fill="#d6cfe6" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="20" font-weight="600" opacity="0.92">news.vettvstudios.com</text>
  <text x="${W - 88}" y="${H - 38}" text-anchor="end" fill="#d6cfe6" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="19" font-weight="500" opacity="0.9">${escXml(creditClean)}</text>
</svg>`);

  const composites = [{ input: overlaySvg, top: 0, left: 0 }];
  if (watermarkBuf) {
    composites.push({ input: watermarkBuf, top: 56, left: 96 });
  }

  await fs.mkdir(path.dirname(dest), { recursive: true });
  await sharp(basePhoto).composite(composites).png({ compressionLevel: 8 }).toFile(dest);

  return { outPath: dest, width: W, height: H, category, headline: lines.join(' / ') };
}

// CLI entrypoint
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback = '') => {
    const i = args.indexOf(flag);
    return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
  };
  const slug = getArg('--slug');
  const image = getArg('--image');
  const headline = getArg('--headline');
  const category = getArg('--category', 'news');
  const credit = getArg('--credit', '');
  const badge = getArg('--badge', '');
  const outPath = getArg('--out', '');
  const position = getArg('--focus', 'attention');

  if (!image || (!slug && !outPath)) {
    console.error('Usage: node scripts/make-cover.mjs --slug <slug> --image <path> --headline "<headline>" --category <desk> [--credit "<credit>"] [--badge BREAKING|LEAK|OPINION|UNVERIFIED]');
    process.exit(1);
  }

  const res = await generateCover({ slug, image, headline, category, credit, badge, outPath, position });
  console.log(`Cover created: ${res.outPath} (${res.width}x${res.height})`);
}
