import { FAST_LANE_FEEDS, SHARDS, WEATHER_CONFIG, SCHOOL_CLOSING_RESOURCES } from './feeds.js';

const MAX_ITEMS = 450;
const RETENTION_MS = 72 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8500;

const BREAKING_RE = /\b(breaking|urgent|state of emergency|airstrike|missile|drone strike|explosion|evacuat|earthquake|tornado|blizzard|indict|supreme court|declares|resigns|shut ?down|outage|breach|zero-day|attack|killed|dead at|dies at)\b/i;
const SENSITIVE_NO_ADS_RE = /\b(airstrike|missile|drone strike|war|military strike|troops|killed|dead|shooting|gunman|massacre|bombing|terror|hostage|casualt|explosion|invasion|nuclear attack|chemical weapon|suicide|fatal)\b/i;
const CLOSING_RE = /\b(school closing|schools closed|school delay|two-hour delay|2-hour delay|early dismissal|weather closing|classes canceled|classes cancelled|no school)\b/i;

function decodeEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripHtml(str = '') {
  return decodeEntities(str)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tagValue(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeEntities(m[1]).trim() : '';
}

function atomLink(block) {
  const alt = block.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  if (alt) return decodeEntities(alt[1]);
  const any = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  return any ? decodeEntities(any[1]) : '';
}

function parseFeed(xml, feed) {
  const items = [];
  const isAtom = /<entry[\s>]/i.test(xml);
  const blocks = xml.match(isAtom ? /<entry[\s\S]*?<\/entry>/gi : /<item[\s\S]*?<\/item>/gi) || [];

  for (const b of blocks.slice(0, 15)) {
    const title = stripHtml(tagValue(b, 'title'));
    const link = (isAtom ? atomLink(b) : stripHtml(tagValue(b, 'link'))) || atomLink(b);
    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    const rawDate = isAtom
      ? tagValue(b, 'published') || tagValue(b, 'updated')
      : tagValue(b, 'pubDate') || tagValue(b, 'dc:date');
    const parsedTs = rawDate ? Date.parse(rawDate) : Date.now();
    const publishedAt = Number.isFinite(parsedTs) ? new Date(parsedTs).toISOString() : new Date().toISOString();

    const rawSummary = isAtom
      ? tagValue(b, 'summary') || tagValue(b, 'content')
      : tagValue(b, 'description') || tagValue(b, 'content:encoded');
    const summary = stripHtml(rawSummary).slice(0, 280);

    const hay = `${title} ${summary}`;
    items.push({
      id: normKey(link),
      title,
      url: link,
      source: feed.name,
      sourceId: feed.id,
      beat: feed.beat,
      fastLane: Boolean(feed.fast),
      publishedAt,
      summary,
      breaking: Boolean(feed.fast && BREAKING_RE.test(hay)),
      sensitiveNoAds: SENSITIVE_NO_ADS_RE.test(hay),
      closingAlert: feed.beat === 'local' && CLOSING_RE.test(hay),
    });
  }
  return items;
}

function normKey(url = '') {
  try {
    const u = new URL(url);
    u.hash = '';
    for (const p of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref', 'fbclid', 'gclid']) {
      u.searchParams.delete(p);
    }
    return u.toString().replace(/\/+$/, '').toLowerCase();
  } catch {
    return url.trim().toLowerCase();
  }
}

function titleTokens(title = '') {
  const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'over', 'after', 'amid', 'new', 'says', 'now', 'your', 'will', 'how', 'why', 'what']);
  return [...new Set(title.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !stop.has(w)))];
}

async function fetchWithTimeout(url, headers = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': WEATHER_CONFIG.userAgent, Accept: 'application/rss+xml, application/atom+xml, application/xml, application/json, text/xml;q=0.9, */*;q=0.8', ...headers },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchWeather(kv) {
  let forecastUrl = await kv.get('wire:nws_forecast_url');
  const out = {
    updatedAt: new Date().toISOString(),
    location: WEATHER_CONFIG.location,
    localAlerts: [],
    nationalAlerts: [],
    periods: [],
    errors: [],
  };

  const tasks = [
    (async () => {
      try {
        const txt = await fetchWithTimeout(WEATHER_CONFIG.localAlertsUrl, { Accept: 'application/geo+json' });
        const d = JSON.parse(txt);
        out.localAlerts = (d.features || []).slice(0, 10).map((f) => ({
          event: f.properties?.event,
          severity: f.properties?.severity,
          headline: f.properties?.headline,
          area: f.properties?.areaDesc,
          ends: f.properties?.ends || f.properties?.expires,
        }));
      } catch (e) { out.errors.push(`localAlerts: ${e.message}`); }
    })(),
    (async () => {
      try {
        const txt = await fetchWithTimeout(WEATHER_CONFIG.nationalAlertsUrl, { Accept: 'application/geo+json' });
        const d = JSON.parse(txt);
        out.nationalAlerts = (d.features || []).slice(0, 12).map((f) => ({
          event: f.properties?.event,
          severity: f.properties?.severity,
          headline: f.properties?.headline,
          area: f.properties?.areaDesc,
          ends: f.properties?.ends || f.properties?.expires,
        }));
      } catch (e) { out.errors.push(`nationalAlerts: ${e.message}`); }
    })(),
    (async () => {
      try {
        if (!forecastUrl) {
          const pts = JSON.parse(await fetchWithTimeout(WEATHER_CONFIG.pointsUrl, { Accept: 'application/geo+json' }));
          forecastUrl = pts.properties?.forecast || '';
          if (forecastUrl) await kv.put('wire:nws_forecast_url', forecastUrl);
        }
        if (forecastUrl) {
          const fc = JSON.parse(await fetchWithTimeout(forecastUrl, { Accept: 'application/geo+json' }));
          out.periods = (fc.properties?.periods || []).slice(0, 6).map((p) => ({
            name: p.name,
            temp: `${p.temperature}°${p.temperatureUnit}`,
            wind: `${p.windSpeed} ${p.windDirection}`,
            short: p.shortForecast,
          }));
        }
      } catch (e) { out.errors.push(`forecast: ${e.message}`); }
    })(),
  ];

  await Promise.allSettled(tasks);
  await kv.put('wire:weather', JSON.stringify(out));
  return out;
}

async function runPoll(env, shardOverride = null) {
  const metaRaw = await env.WIRE_KV.get('wire:meta');
  const meta = metaRaw ? JSON.parse(metaRaw) : { lastShard: -1, totalPolls: 0 };
  const shardIdx = shardOverride !== null && shardOverride >= 0 && shardOverride < SHARDS.length
    ? shardOverride
    : (meta.lastShard + 1) % SHARDS.length;

  const feeds = [...FAST_LANE_FEEDS, ...SHARDS[shardIdx]];
  const feedErrors = [];
  const fetched = [];

  await Promise.allSettled(
    feeds.map(async (f) => {
      try {
        const xml = await fetchWithTimeout(f.url);
        const items = parseFeed(xml, f);
        fetched.push(...items);
      } catch (e) {
        feedErrors.push({ id: f.id, name: f.name, error: e.message });
      }
    })
  );

  const weather = await fetchWeather(env.WIRE_KV);

  const existingRaw = await env.WIRE_KV.get('wire:items');
  const existing = existingRaw ? JSON.parse(existingRaw) : [];
  const byId = new Map();
  const cutoff = Date.now() - RETENTION_MS;

  for (const item of [...fetched, ...existing]) {
    const ts = Date.parse(item.publishedAt);
    if (Number.isFinite(ts) && ts < cutoff) continue;
    if (!byId.has(item.id)) byId.set(item.id, item);
  }

  const allItems = [...byId.values()]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, MAX_ITEMS);

  // Detect multi-source breaking clusters (same key tokens across >=2 sources within last 24h)
  const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const recent = allItems.filter((it) => Date.parse(it.publishedAt) >= dayAgo);
  const breaking = recent
    .filter((it) => {
      if (it.breaking) return true;
      const tA = new Set(titleTokens(it.title));
      if (tA.size < 3) return false;
      const matchingSources = new Set([it.sourceId]);
      for (const other of recent) {
        if (other.sourceId === it.sourceId) continue;
        const overlap = titleTokens(other.title).filter((w) => tA.has(w)).length;
        if (overlap >= 3) matchingSources.add(other.sourceId);
      }
      return matchingSources.size >= 2;
    })
    .slice(0, 30);

  const closings = {
    updatedAt: new Date().toISOString(),
    location: WEATHER_CONFIG.location,
    alerts: allItems.filter((it) => it.closingAlert).slice(0, 20),
    officialLinks: SCHOOL_CLOSING_RESOURCES,
  };

  const newMeta = {
    version: '1.0.0',
    lastPollAt: new Date().toISOString(),
    lastShard: shardIdx,
    totalShards: SHARDS.length,
    totalPolls: (meta.totalPolls || 0) + 1,
    feedsChecked: feeds.length,
    fetchedCount: fetched.length,
    storedCount: allItems.length,
    breakingCount: breaking.length,
    closingCount: closings.alerts.length,
    feedErrors,
    weatherErrors: weather.errors,
  };

  await Promise.all([
    env.WIRE_KV.put('wire:items', JSON.stringify(allItems)),
    env.WIRE_KV.put('wire:breaking', JSON.stringify(breaking)),
    env.WIRE_KV.put('wire:closings', JSON.stringify(closings)),
    env.WIRE_KV.put('wire:meta', JSON.stringify(newMeta)),
  ]);

  return newMeta;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(runPoll(env, null));
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        },
      });
    }

    if (url.pathname === '/' || url.pathname === '/api/health') {
      const meta = JSON.parse((await env.WIRE_KV.get('wire:meta')) || '{}');
      return jsonResponse({ service: 'vettv-news-wire-monitor', ok: true, ...meta });
    }

    if (url.pathname === '/api/wire') {
      const beat = url.searchParams.get('beat');
      const limit = Math.max(1, Math.min(200, Number(url.searchParams.get('limit') || 60)));
      let items = JSON.parse((await env.WIRE_KV.get('wire:items')) || '[]');
      if (beat) items = items.filter((it) => it.beat === beat);
      return jsonResponse({ count: Math.min(items.length, limit), totalStored: items.length, items: items.slice(0, limit) });
    }

    if (url.pathname === '/api/breaking') {
      const items = JSON.parse((await env.WIRE_KV.get('wire:breaking')) || '[]');
      return jsonResponse({ count: items.length, items });
    }

    if (url.pathname === '/api/weather') {
      const data = JSON.parse((await env.WIRE_KV.get('wire:weather')) || '{}');
      return jsonResponse(data);
    }

    if (url.pathname === '/api/closings') {
      const data = JSON.parse((await env.WIRE_KV.get('wire:closings')) || JSON.stringify({ alerts: [], officialLinks: SCHOOL_CLOSING_RESOURCES }));
      return jsonResponse(data);
    }

    if (url.pathname === '/api/poll' && request.method === 'POST') {
      const auth = request.headers.get('Authorization') || '';
      if (!env.WIRE_ADMIN_TOKEN || auth !== `Bearer ${env.WIRE_ADMIN_TOKEN}`) {
        return jsonResponse({ error: 'Unauthorized' }, 401);
      }
      const shardParam = url.searchParams.get('shard');
      const shardIdx = shardParam !== null ? Number(shardParam) : null;
      const meta = await runPoll(env, Number.isInteger(shardIdx) ? shardIdx : null);
      return jsonResponse({ ok: true, meta });
    }

    return jsonResponse({ error: 'Not found', endpoints: ['/api/health', '/api/wire', '/api/breaking', '/api/weather', '/api/closings'] }, 404);
  },
};
