#!/usr/bin/env node
/**
 * VetTV News Hunter CLI
 * Pulls live deduplicated wire stories, breaking alerts, weather, and school closings
 * from the 24/7 Cloudflare Worker (vettv-news-wire-monitor), compares against all
 * published posts in src/content/posts/, and emits a balanced 3–4 story Wire Sheet
 * (targeting 6–8 articles/day across the 6:00 AM & 5:00 PM CT Review-First runs).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(__dirname, '..');
const WIRE_BASE = process.env.VETTV_WIRE_URL || 'https://vettv-news-wire-monitor.vetgaming1982.workers.dev';
const OUT_FILE = resolve(REPO, 'tmp', 'wire-sheet.json');

const STOP = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'over', 'after', 'amid', 'new', 'says', 'now', 'your', 'will', 'how', 'why', 'what', 'its', 'are', 'was', 'has', 'have', 'been', 'more', 'than']);

function tokens(str = '') {
  return new Set(
    str.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !STOP.has(w))
  );
}

function overlapRatio(a, b) {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared / Math.min(a.size, b.size);
}

function loadExistingTitles() {
  const postsDir = join(REPO, 'src', 'content', 'posts');
  const existing = [];
  for (const f of readdirSync(postsDir).filter((n) => n.endsWith('.md'))) {
    const raw = readFileSync(join(postsDir, f), 'utf8');
    const m = raw.match(/^title:\s*["']?(.+?)["']?\s*$/m);
    if (m) existing.push({ slug: f.replace(/\.md$/, ''), title: m[1], toks: tokens(m[1]) });
  }
  return existing;
}

function checkHistoryCalendar() {
  const p = join(REPO, 'src', 'data', 'this-day-in-history.json');
  if (!existsSync(p)) return { daysAhead: 0, warning: 'this-day-in-history.json missing' };
  const entries = JSON.parse(readFileSync(p, 'utf8'));
  const set = new Set(entries.map((e) => e.mmdd));
  const now = new Date();
  let daysAhead = 0;
  for (let i = 0; i < 30; i++) {
    const d = new Date(now.getTime() + i * 86400000);
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', month: '2-digit', day: '2-digit' }).formatToParts(d);
    const key = `${parts.find((x) => x.type === 'month')?.value}-${parts.find((x) => x.type === 'day')?.value}`;
    if (set.has(key)) daysAhead++;
    else break;
  }
  return {
    totalLoaded: entries.length,
    consecutiveDaysAhead: daysAhead,
    warning: daysAhead < 7 ? `Only ${daysAhead} upcoming history day(s) loaded — top up this-day-in-history.json!` : null,
  };
}

async function fetchJson(path) {
  const res = await fetch(`${WIRE_BASE}${path}`, { signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`${path} HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const existing = loadExistingTitles();
  const [health, wire, breaking, weather, closings] = await Promise.all([
    fetchJson('/api/health'),
    fetchJson('/api/wire?limit=200'),
    fetchJson('/api/breaking'),
    fetchJson('/api/weather'),
    fetchJson('/api/closings'),
  ]);

  const seenUrl = new Set();
  const fresh = [];
  for (const it of wire.items || []) {
    if (seenUrl.has(it.id)) continue;
    seenUrl.add(it.id);
    const t = tokens(it.title);
    const isDup = existing.some((ex) => overlapRatio(t, ex.toks) >= 0.65);
    if (!isDup) fresh.push(it);
  }

  // Pick a balanced top-4 slate across distinct beats (breaking first)
  const picks = [];
  const usedBeats = new Set();
  const prioritized = [...fresh].sort((a, b) => Number(b.breaking) - Number(a.breaking) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  for (const it of prioritized) {
    if (picks.length >= 4) break;
    if (usedBeats.has(it.beat) && picks.length < 3) continue;
    picks.push(it);
    usedBeats.add(it.beat);
  }

  const ctWeekday = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'long' }).format(new Date());
  const ctDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
  const isSunday = ctWeekday === 'Sunday';
  const historyStatus = checkHistoryCalendar();

  const sheet = {
    generatedAt: new Date().toISOString(),
    dateCT: ctDate,
    weekdayCT: ctWeekday,
    isSundayComicsDay: isSunday,
    historyStatus,
    wireHealth: {
      lastPollAt: health.lastPollAt,
      lastShard: health.lastShard,
      storedCount: health.storedCount,
      breakingCount: health.breakingCount,
      feedErrors: (health.feedErrors || []).length,
    },
    existingPostCount: existing.length,
    freshCandidateCount: fresh.length,
    recommendedPicks: picks,
    breakingAlerts: (breaking.items || []).slice(0, 10),
    weatherSummary: {
      location: weather.location,
      localAlerts: weather.localAlerts || [],
      nationalSevereCount: (weather.nationalAlerts || []).length,
      forecast: (weather.periods || []).slice(0, 3),
    },
    schoolClosings: closings.alerts || [],
    candidatesByBeat: fresh.reduce((acc, it) => {
      acc[it.beat] = acc[it.beat] || [];
      if (acc[it.beat].length < 5) acc[it.beat].push({ title: it.title, source: it.source, url: it.url, sensitiveNoAds: it.sensitiveNoAds, publishedAt: it.publishedAt });
      return acc;
    }, {}),
  };

  if (!existsSync(join(REPO, 'tmp'))) mkdirSync(join(REPO, 'tmp'), { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(sheet, null, 2) + '\n', 'utf8');

  console.log(`=== VETTV NEWS WIRE SHEET (${ctDate} · ${ctWeekday}) ===`);
  console.log(`Existing posts: ${existing.length} | Wire stored: ${health.storedCount} | Fresh candidates: ${fresh.length} | Feed errors: ${(health.feedErrors || []).length}`);
  console.log(`History buffer: ${historyStatus.consecutiveDaysAhead} consecutive days ahead${historyStatus.warning ? ' [WARN: ' + historyStatus.warning + ']' : ''}`);
  console.log(`Sunday Comics day: ${isSunday ? 'YES — verify/add vintage pre-1929 strip!' : 'No'}`);
  console.log(`Weather (${weather.location}): ${(weather.localAlerts || []).length} local alerts | ${(weather.nationalAlerts || []).length} severe U.S. alerts | Forecast: ${(weather.periods || []).slice(0, 2).map((p) => `${p.name}: ${p.temp} ${p.short}`).join(' · ')}`);
  console.log(`School closings watch: ${(closings.alerts || []).length} matching item(s)`);
  console.log('\n--- RECOMMENDED 4-STORY SLATE (6-8/day target) ---');
  for (const [i, p] of picks.entries()) {
    console.log(`${i + 1}. [${p.beat.toUpperCase()}]${p.breaking ? ' [BREAKING]' : ''}${p.sensitiveNoAds ? ' [noAds:true]' : ''} ${p.title}`);
    console.log(`   ${p.source} — ${p.url}`);
  }
  console.log(`\nSaved full brief -> ${OUT_FILE}`);
}

main().catch((e) => {
  console.error('news-hunter failed:', e.message);
  process.exit(1);
});
