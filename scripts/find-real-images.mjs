#!/usr/bin/env node
/**
 * VetTV News — Real Non-AI Image Finder & Downloader
 *
 * Finds real editorial photography & official press/product images for a news story:
 *   1. Official Steam Store press art (when a Steam app ID is present)
 *   2. Source article og:image / twitter:image / high-res editorial images (filtered for logos & AI hosts)
 *   3. Wikimedia Commons API (free, no key required — public domain / CC-BY / CC-BY-SA real photos with attribution)
 *   4. Optional Pexels API (if PEXELS_API_KEY env var is set)
 *
 * Usage:
 *   node scripts/find-real-images.mjs --query "US Capitol Congress" [--url "https://..."] [--download-dir tmp/img] [--limit 5] [--json]
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const UA = 'VetTVNewsEditorialBot/2.0 (+https://news.vettvstudios.com/editorial-standards/; contact: vet@vettvstudios.com)';

// Block known AI image generators & low-value tracking/logo patterns.
const BLOCKED_IMAGE_HOSTS = [
  'midjourney.com',
  'oaidalleapiprodscus',
  'dalle',
  'ideogram.ai',
  'leonardo.ai',
  'playgroundai.com',
  'nightcafe.studio',
  'civitai.com',
  'lexica.art',
  'bing.com/th',
  'googleusercontent.com/mail',
  'gravatar.com',
  'doubleclick.net',
  'facebook.com/tr',
];

const BLOCKED_URL_PATTERNS = [
  /logo|favicon|icon|avatar|badge|sprite|pixel|spacer|placeholder|default-og|share-default|1x1/i,
  /\.svg(\?|$)/i,
  /\.gif(\?|$)/i,
];

function isAllowedImageUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  if (!/^https?:\/\//i.test(raw)) return false;
  const lower = raw.toLowerCase();
  if (BLOCKED_IMAGE_HOSTS.some((h) => lower.includes(h))) return false;
  if (BLOCKED_URL_PATTERNS.some((re) => re.test(lower))) return false;
  return true;
}

function stripHtml(s = '') {
  return String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function resolveUrl(href, base) {
  try {
    return new URL(href, base).href;
  } catch {
    return '';
  }
}

/**
 * Extract Steam official header / library hero art if a Steam Store URL is detected.
 */
export function extractSteamImages(sourceUrl = '', html = '') {
  const results = [];
  const matches = new Set();
  for (const text of [sourceUrl, html]) {
    for (const m of String(text).matchAll(/store\.steampowered\.com\/app\/(\d+)/gi)) {
      matches.add(m[1]);
    }
  }
  for (const appId of matches) {
    results.push({
      url: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_hero.jpg`,
      source: 'steam',
      title: `Official Steam key art (App ${appId})`,
      author: 'Official publisher via Steam',
      license: 'Official promotional / press art',
      creditUrl: `https://store.steampowered.com/app/${appId}/`,
      width: 1920,
      height: 620,
    });
    results.push({
      url: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`,
      source: 'steam',
      title: `Official Steam header art (App ${appId})`,
      author: 'Official publisher via Steam',
      license: 'Official promotional / press art',
      creditUrl: `https://store.steampowered.com/app/${appId}/`,
      width: 920,
      height: 430,
    });
  }
  return results;
}

/**
 * Extract real editorial / press images from a source webpage's HTML.
 */
export function extractPageImages(sourceUrl, html) {
  if (!html) return [];
  const host = (() => {
    try { return new URL(sourceUrl).hostname.replace(/^www\./, ''); } catch { return 'source'; }
  })();
  const seen = new Set();
  const out = [];

  const add = (rawUrl, alt = '', priority = 'body') => {
    const abs = resolveUrl(rawUrl, sourceUrl);
    if (!abs || seen.has(abs) || !isAllowedImageUrl(abs)) return;
    seen.add(abs);
    out.push({
      url: abs,
      source: priority === 'meta' ? 'source-og' : 'source-body',
      title: alt || `Editorial image from ${host}`,
      author: host,
      license: `Editorial / press image via ${host}`,
      creditUrl: sourceUrl,
      width: 0,
      height: 0,
    });
  };

  // 1. Open Graph & Twitter card images first (typically the primary press/editorial photo)
  const metaRe = /<meta\s+[^>]*?(?:property|name)=["'](og:image|og:image:secure_url|twitter:image|twitter:image:src)["'][^>]*?content=["']([^"']+)["'][^>]*>/gi;
  const metaReAlt = /<meta\s+[^>]*?content=["']([^"']+)["'][^>]*?(?:property|name)=["'](og:image|og:image:secure_url|twitter:image|twitter:image:src)["'][^>]*>/gi;
  for (const m of html.matchAll(metaRe)) add(m[2], `Lead editorial image via ${host}`, 'meta');
  for (const m of html.matchAll(metaReAlt)) add(m[1], `Lead editorial image via ${host}`, 'meta');

  // 2. High-res images inside <figure> / <article> / <main>
  const imgRe = /<img\s+[^>]*?src=["']([^"']+)["'][^>]*>/gi;
  for (const m of html.matchAll(imgRe)) {
    const tag = m[0];
    const src = m[1];
    const altMatch = tag.match(/alt=["']([^"']*)["']/i);
    const wMatch = tag.match(/width=["']?(\d+)/i);
    if (wMatch && Number(wMatch[1]) < 400) continue;
    add(src, altMatch?.[1]?.trim() || '', 'body');
    if (out.length >= 8) break;
  }

  return out;
}

/**
 * Search Wikimedia Commons for real, non-AI, public-domain / Creative Commons photographs.
 */
export async function searchWikimediaCommons(query, limit = 6) {
  if (!query || !query.trim()) return [];
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6', // File: namespace
    gsrsearch: `${query} filetype:bitmap`,
    gsrlimit: String(Math.min(12, Math.max(limit * 2, 6))),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '1920',
    format: 'json',
    origin: '*',
  });
  const endpoint = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const res = await fetch(endpoint, { headers: { 'User-Agent': UA } });
  if (!res.ok) return [];
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});

  const results = [];
  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
    // Prefer landscape high-res photographs (>= 900px wide)
    if ((info.width || 0) < 900 || (info.height || 0) < 480) continue;
    if (info.width / info.height < 1.15) continue;

    const meta = info.extmetadata || {};
    const license = stripHtml(meta.LicenseShortName?.value || meta.UsageTerms?.value || 'Wikimedia Commons');
    const artist = stripHtml(meta.Artist?.value || meta.Credit?.value || 'Wikimedia Commons contributor');
    const desc = stripHtml(meta.ImageDescription?.value || p.title?.replace(/^File:/, '') || query);
    // Reject obvious AI-generated uploads on Commons
    if (/\b(ai[- ]generated|midjourney|dall[- ]?e|stable diffusion|sora|gemini imagen)\b/i.test(`${desc} ${artist} ${p.title}`)) {
      continue;
    }
    // Only allow clearly free/open licenses (PD, CC0, CC-BY, CC-BY-SA)
    if (!/(public domain|cc0|cc[- ]by|gfdl|pd-|usgov|nasa|attribution)/i.test(license)) {
      continue;
    }

    results.push({
      url: info.thumburl || info.url,
      originalUrl: info.url,
      source: 'wikimedia',
      title: desc.slice(0, 140),
      author: artist.slice(0, 80),
      license,
      creditUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
      width: info.thumbwidth || info.width,
      height: info.thumbheight || info.height,
    });
    if (results.length >= limit) break;
  }
  return results;
}

/**
 * Optional: Search Pexels real stock photography if PEXELS_API_KEY is configured.
 */
export async function searchPexels(query, limit = 4) {
  const key = process.env.PEXELS_API_KEY;
  if (!key || !query) return [];
  const res = await fetch(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&per_page=${limit}`,
    { headers: { Authorization: key, 'User-Agent': UA } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data.photos || []).map((p) => ({
    url: p.src?.large2x || p.src?.original,
    source: 'pexels',
    title: p.alt || query,
    author: p.photographer || 'Pexels contributor',
    license: 'Pexels License (free real photography)',
    creditUrl: p.url,
    width: p.width,
    height: p.height,
  }));
}

/**
 * Download an image URL and verify it's a valid high-res bitmap image.
 */
export async function downloadImage(candidate, outPath) {
  const res = await fetch(candidate.url, {
    headers: { 'User-Agent': UA, Accept: 'image/avif,image/webp,image/png,image/jpeg,*/*' },
    redirect: 'follow',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${candidate.url}`);
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (!ct.startsWith('image/') || ct.includes('svg')) {
    throw new Error(`Not a raster image (${ct}) at ${candidate.url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000) throw new Error(`Image too small (${buf.length} bytes), likely thumbnail/icon`);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, buf);
  return { path: outPath, bytes: buf.length, contentType: ct };
}

/**
 * High-level finder combining Steam, source page, Wikimedia Commons, and optional Pexels.
 */
export async function findRealImages({ url: sourceUrl = '', html = '', query = '', limit = 6 } = {}) {
  let pageHtml = html;
  if (sourceUrl && !pageHtml) {
    try {
      const r = await fetch(sourceUrl, { headers: { 'User-Agent': UA }, redirect: 'follow' });
      if (r.ok) pageHtml = await r.text();
    } catch {
      // Ignore fetch errors; fall back to Wikimedia search
    }
  }

  const steam = extractSteamImages(sourceUrl, pageHtml);
  const pageImgs = extractPageImages(sourceUrl, pageHtml);
  const [wiki, pexels] = await Promise.all([
    searchWikimediaCommons(query, limit).catch(() => []),
    searchPexels(query, 3).catch(() => []),
  ]);

  // Order: official Steam press art -> Wikimedia Commons (safest attribution) -> source press/OG image -> Pexels
  const combined = [...steam, ...wiki, ...pageImgs, ...pexels];
  const seen = new Set();
  return combined.filter((item) => {
    if (!item.url || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  }).slice(0, Math.max(limit * 2, 10));
}

// CLI entrypoint
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback = '') => {
    const i = args.indexOf(flag);
    return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
  };
  const sourceUrl = getArg('--url');
  const query = getArg('--query');
  const downloadDir = getArg('--download-dir');
  const limit = Number(getArg('--limit', '6')) || 6;
  const asJson = args.includes('--json');

  if (!sourceUrl && !query) {
    console.error('Usage: node scripts/find-real-images.mjs --query "<topic>" [--url "https://..."] [--download-dir <dir>] [--limit 6] [--json]');
    process.exit(1);
  }

  const results = await findRealImages({ url: sourceUrl, query, limit });

  if (downloadDir && results.length) {
    let saved = 0;
    for (let i = 0; i < results.length && saved < Math.min(3, limit); i++) {
      const ext = results[i].url.match(/\.(png|webp)(\?|$)/i)?.[1]?.toLowerCase() || 'jpg';
      const target = path.join(downloadDir, `candidate-${saved + 1}.${ext}`);
      try {
        const info = await downloadImage(results[i], target);
        results[i].localPath = info.path;
        results[i].bytes = info.bytes;
        saved++;
      } catch (err) {
        results[i].downloadError = err.message;
      }
    }
  }

  if (asJson) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    console.log(`Found ${results.length} real non-AI image candidate(s):\n`);
    results.forEach((r, idx) => {
      console.log(`${idx + 1}. [${r.source.toUpperCase()}] ${r.title}`);
      console.log(`   URL:     ${r.url}`);
      console.log(`   Credit:  ${r.author} (${r.license})`);
      console.log(`   Source:  ${r.creditUrl}`);
      if (r.localPath) console.log(`   Saved:   ${r.localPath} (${Math.round(r.bytes / 1024)} KB)`);
      console.log('');
    });
  }
}
