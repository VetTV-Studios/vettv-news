#!/usr/bin/env node
/**
 * VetTV News — Link-to-Article Research, Real-Image, Cover & Publish Tool
 *
 * Give this script any news/announcement URL and it will:
 *   1. Fetch the source page and extract title, author, date, body text, and outbound primary source links.
 *   2. Check src/content/posts/ for duplicates so the same story isn't published twice.
 *   3. Source & download REAL, non-AI photographs (Wikimedia Commons / Steam official art / press og:image)
 *      with verified author + license credits — both header cover AND optional inline editorial images.
 *   4. Render a 1920x1080 broadcast cover image at public/covers/<slug>.png via scripts/make-cover.mjs.
 *   5. If GEMINI_API_KEY, ANTHROPIC_API_KEY, or OPENAI_API_KEY is set in env/.env, draft the full
 *      VetTV News house-style article automatically; otherwise write a richly pre-filled draft + research brief.
 *   6. Optionally run `npm run build`, commit, push, and open a PR (--pr) or push to main (--publish).
 *
 * Usage:
 *   npm run publish-url -- "https://example.com/news-story"
 *   npm run publish-url -- "https://example.com/news-story" --category politics --pr
 *   npm run publish-url -- "https://example.com/news-story" --category sports --image-query "NBA basketball arena" --publish
 */

import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { findRealImages, downloadImage } from './find-real-images.mjs';
import { generateCover } from './make-cover.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(ROOT, 'src', 'content', 'posts');
const UA = 'VetTVNewsEditorialBot/2.0 (+https://news.vettvstudios.com/editorial-standards/; contact: vet@vettvstudios.com)';

// Load local .env if present (gitignored)
async function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!existsSync(envPath)) return;
  const text = await fs.readFile(envPath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]]) continue;
    process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

function slugify(text, maxWords = 8) {
  return String(text || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, maxWords)
    .join('-');
}

function decodeEntities(s = '') {
  return String(s)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function extractPageContent(url, html) {
  const getMeta = (keys) => {
    for (const k of keys) {
      const r1 = new RegExp(`<meta\\s+[^>]*?(?:property|name)=["']${k}["'][^>]*?content=["']([^"']+)["']`, 'i');
      const r2 = new RegExp(`<meta\\s+[^>]*?content=["']([^"']+)["'][^>]*?(?:property|name)=["']${k}["']`, 'i');
      const m = html.match(r1) || html.match(r2);
      if (m?.[1]) return decodeEntities(m[1].trim());
    }
    return '';
  };

  const rawTitle =
    getMeta(['og:title', 'twitter:title']) ||
    decodeEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '');
  const title = rawTitle.replace(/\s*[|\-–—]\s*[^|\-–—]{2,40}$/, '').trim() || rawTitle;
  const description = getMeta(['og:description', 'description', 'twitter:description']);
  const publishedTime = getMeta(['article:published_time', 'og:published_time', 'pubdate', 'date']);
  const siteName = getMeta(['og:site_name']) || new URL(url).hostname.replace(/^www\./, '');

  // Strip boilerplate scripts/styles/nav/footer to extract clean article text
  const cleaned = html
    .replace(/<(script|style|noscript|svg|nav|footer|header|aside)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');

  const articleMatch = cleaned.match(/<article[\s\S]*?<\/article>/i) || cleaned.match(/<main[\s\S]*?<\/main>/i);
  const scope = articleMatch ? articleMatch[0] : cleaned;

  const paragraphs = [...scope.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => decodeEntities(m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()))
    .filter((p) => p.length > 40);

  // Extract outbound primary source links inside article body
  const sourceHost = new URL(url).hostname.replace(/^www\./, '');
  const outbound = [];
  const seenHref = new Set([url]);
  for (const m of scope.matchAll(/<a\s+[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1];
    const anchor = decodeEntities(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    if (!anchor || seenHref.has(href)) continue;
    try {
      const h = new URL(href).hostname.replace(/^www\./, '');
      if (h === sourceHost) continue;
      if (/facebook\.com|twitter\.com|x\.com\/intent|instagram\.com|pinterest\.com|mailto:/i.test(href)) continue;
      seenHref.add(href);
      outbound.push({ title: `${anchor} (${h})`, url: href });
    } catch {
      // skip invalid URLs
    }
    if (outbound.length >= 10) break;
  }

  return {
    url,
    siteName,
    title,
    description,
    publishedTime,
    bodyText: paragraphs.join('\n\n').slice(0, 12000),
    outboundLinks: outbound,
  };
}

function inferCategory(text = '') {
  const t = text.toLowerCase();
  if (/\b(congress|senate|house of representatives|white house|supreme court|trump|biden|election|governor|bill passed|impeach|tariff|federal rule)\b/.test(t)) return 'politics';
  if (/\b(nfl|nba|mlb|nhl|ncaa|ufc|wwe|aew|f1|formula 1|nascar|premier league|champions league|olympics|playoffs|quarterback|touchdown|championship|grand prix)\b/.test(t)) return 'sports';
  if (/\b(steam deck|rog ally|legion go|handheld pc|steam frame|ayaneo|gpd win|claw 8)\b/.test(t)) return 'handhelds';
  if (/\b(steamos|bazzite|cachyos|proton|decky|linux gaming|mesa|vulkan|kernel)\b/.test(t)) return 'linux-steamos';
  if (/\b(windows 11|windows 10|patch tuesday|kb\d{6,}|microsoft store|task manager)\b/.test(t)) return 'windows';
  if (/\b(macos|macbook|apple silicon|hackintosh|opencore|m4|m5)\b/.test(t)) return 'macos';
  if (/\b(reactos|open nt|nt kernel)\b/.test(t)) return 'open-nt';
  if (/\b(free to keep|free trial|% off|sale ends|humble bundle|epic games store free|steam deal)\b/.test(t)) return 'deals';
  if (/\b(xbox|playstation|ps5|nintendo|switch 2|steam|game pass|esports|rpg|fps|emulator|retro)\b/.test(t)) return 'gaming';
  if (/\b(ipo|earnings|revenue|sec filing|merger|acquisition|stock|wall street|nasdaq|nyse|billion|quarterly)\b/.test(t)) return 'business';
  if (/\b(movie|film|box office|disney\+|netflix|hbo|streaming|album|concert|tiktok|twitch|creator)\b/.test(t)) return 'entertainment';
  if (/\b(nato|ukraine|european union|china|japan|united nations|foreign ministry)\b/.test(t)) return 'world';
  if (/\b(fbi|faa|cdc|hurricane|earthquake|storm|shooting|indicted|emergency|national|iowa|california)\b/.test(t)) return 'national';
  if (/\b(ai|openai|anthropic|claude|gemini|nvidia|amd|intel|cybersecurity|software|app|browser|chip)\b/.test(t)) return 'tech';
  return 'news';
}

async function checkDuplicates(sourceUrl, slug) {
  const files = (await fs.readdir(POSTS_DIR)).filter((f) => f.endsWith('.md'));
  for (const f of files) {
    if (f === `${slug}.md`) return { duplicate: true, reason: `Slug already exists: src/content/posts/${f}` };
    const raw = await fs.readFile(path.join(POSTS_DIR, f), 'utf8');
    if (raw.includes(sourceUrl)) return { duplicate: true, reason: `Source URL already cited in src/content/posts/${f}` };
  }
  return { duplicate: false };
}

function ctNowParts() {
  const now = new Date();
  const fmtDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const fmtTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now);
  // Central offset: CDT (-05:00) Mar-Nov, CST (-06:00) Nov-Mar
  const tzName = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', timeZoneName: 'short' }).format(now);
  const offset = /CDT/i.test(tzName) ? '-05:00' : '-06:00';
  return { pubDate: fmtDate, publishedAt: `${fmtDate}T${fmtTime}${offset}` };
}

async function draftWithLLM({ extracted, category, coverCredit, inlineImages }) {
  const systemPrompt = `You are a senior reporter for VetTV News (https://news.vettvstudios.com).
Follow strict journalistic standards:
- Write an original, thorough, fair, well-structured news article based ONLY on the provided source material. Never invent facts, quotes, or numbers.
- Open immediately with what happened, who said it, and when.
- Use clean ## section subheadings, short readable paragraphs, and bullet lists where helpful.
- For political/controversial stories, report neutrally: what happened, what each side said on the record, and what happens next.
- Quote officials/documents accurately and attribute every claim with markdown links to the source URLs.
- Include a brief closing "## Why it matters" or "## What happens next" section.
- If inlineImages are provided, embed them naturally with markdown <figure><img src="..." alt="..." /><figcaption>...</figcaption></figure>.
- End with an italic *Sources:* line linking every source and an italic *Cover photo:* credit line.
- Return ONLY a valid JSON object with keys:
  "title": string (crisp Title Case headline, <= 90 chars),
  "coverHeadline": string (punchy 4-9 word headline for the 1920x1080 cover image),
  "description": string (2-3 sentence lede summarizing what happened, who, and when),
  "tags": string[] (up to 3 lowercase kebab-case tags),
  "type": "news" | "opinion" | "guide" | "review" | "deal",
  "xPost": string (ready-to-paste X post <= 200 chars BEFORE URL, with 1-2 hashtags),
  "body": string (full markdown article body, no frontmatter, no H1).`;

  const userPayload = JSON.stringify({
    sourceUrl: extracted.url,
    siteName: extracted.siteName,
    sourceTitle: extracted.title,
    sourceDescription: extracted.description,
    publishedTime: extracted.publishedTime,
    category,
    outboundLinks: extracted.outboundLinks,
    coverCredit,
    inlineImages,
    articleText: extracted.bodyText,
  });

  // 1. Google Gemini API (GEMINI_API_KEY)
  if (process.env.GEMINI_API_KEY) {
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPayload }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.3 },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}: ${await res.text()}`);
    const data = await res.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return JSON.parse(raw);
  }

  // 2. Anthropic API (ANTHROPIC_API_KEY)
  if (process.env.ANTHROPIC_API_KEY) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5',
        max_tokens: 4096,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPayload }],
      }),
    });
    if (!res.ok) throw new Error(`Anthropic API HTTP ${res.status}: ${await res.text()}`);
    const data = await res.json();
    const txt = data.content?.[0]?.text || '';
    const jsonMatch = txt.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch ? jsonMatch[0] : txt);
  }

  // 3. OpenAI API (OPENAI_API_KEY)
  if (process.env.OPENAI_API_KEY) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPayload },
        ],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI API HTTP ${res.status}: ${await res.text()}`);
    const data = await res.json();
    return JSON.parse(data.choices?.[0]?.message?.content || '{}');
  }

  return null;
}

function yamlStr(s = '') {
  return JSON.stringify(String(s).replace(/\s+/g, ' ').trim());
}

async function main() {
  await loadDotEnv();
  const args = process.argv.slice(2);
  const sourceUrl = args.find((a) => /^https?:\/\//i.test(a));
  const getArg = (flag, fallback = '') => {
    const i = args.indexOf(flag);
    return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
  };

  if (!sourceUrl) {
    console.error('Usage: npm run publish-url -- "<https://source-url>" [--category <desk>] [--image-query "<keywords>"] [--badge BREAKING|LEAK|OPINION] [--pr | --publish] [--force]');
    process.exit(1);
  }

  console.log(`\n[1/6] Fetching source URL: ${sourceUrl}`);
  const res = await fetch(sourceUrl, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  if (!res.ok) throw new Error(`Failed to fetch source URL (HTTP ${res.status})`);
  const html = await res.text();
  const extracted = extractPageContent(sourceUrl, html);
  console.log(`      Title: ${extracted.title}`);
  console.log(`      Extracted ${extracted.bodyText.length} chars & ${extracted.outboundLinks.length} outbound links.`);

  const category = getArg('--category') || inferCategory(`${extracted.title} ${extracted.description} ${extracted.bodyText.slice(0, 1500)}`);
  const customSlug = getArg('--slug');
  const slug = customSlug || slugify(extracted.title);
  const badge = getArg('--badge', '');
  const force = args.includes('--force');

  console.log(`[2/6] Checking for duplicates (slug: ${slug}, desk: ${category})`);
  if (!force) {
    const dup = await checkDuplicates(sourceUrl, slug);
    if (dup.duplicate) {
      console.error(`Duplicate detected: ${dup.reason}\nPass --force to override or update the existing post instead.`);
      process.exit(1);
    }
  }

  console.log('[3/6] Sourcing real, non-AI editorial images...');
  const imgQuery = getArg('--image-query') || extracted.title.split(/[:—–-]/)[0].trim();
  const candidates = await findRealImages({ url: sourceUrl, html, query: imgQuery, limit: 6 });

  const tmpDir = path.join(os.tmpdir(), `vettv-img-${slug}`);
  await fs.mkdir(tmpDir, { recursive: true });

  let coverCandidate = null;
  let coverTempPath = '';
  const inlineImages = [];

  for (const cand of candidates) {
    const ext = cand.url.match(/\.(png|webp)(\?|$)/i)?.[1]?.toLowerCase() || 'jpg';
    try {
      if (!coverCandidate) {
        const p = path.join(tmpDir, `cover-raw.${ext}`);
        await downloadImage(cand, p);
        coverCandidate = cand;
        coverTempPath = p;
        console.log(`      Header photo: [${cand.source}] ${cand.author} (${cand.license})`);
      } else if (inlineImages.length < 1 && cand.source !== coverCandidate.source) {
        const inlineFile = `image-${inlineImages.length + 1}.${ext}`;
        const inlineAbs = path.join(ROOT, 'public', 'images', slug, inlineFile);
        await downloadImage(cand, inlineAbs);
        inlineImages.push({
          publicPath: `/images/${slug}/${inlineFile}`,
          alt: cand.title,
          credit: `${cand.title} — ${cand.author} (${cand.license})`,
          creditUrl: cand.creditUrl,
        });
        console.log(`      Inline photo: [${cand.source}] /images/${slug}/${inlineFile}`);
      }
    } catch {
      // Try next candidate
    }
    if (coverCandidate && inlineImages.length >= 1) break;
  }

  console.log('[4/6] Drafting article content...');
  const coverCreditText = coverCandidate
    ? `Photo: ${coverCandidate.author} (${coverCandidate.license})`
    : '';

  const aiDraft = await draftWithLLM({
    extracted,
    category,
    coverCredit: coverCandidate
      ? `${coverCandidate.title}, by ${coverCandidate.author}, ${coverCandidate.license} (${coverCandidate.creditUrl})`
      : '',
    inlineImages,
  });

  const isDraft = !aiDraft;
  const finalTitle = aiDraft?.title || extracted.title || 'Untitled Story';
  const coverHeadline = aiDraft?.coverHeadline || finalTitle;
  const finalDesc = aiDraft?.description || extracted.description || 'Summary pending editorial review.';
  const finalTags = (aiDraft?.tags || [category]).slice(0, 3);
  const finalType = aiDraft?.type || 'news';

  let coverRel = '';
  if (coverTempPath) {
    console.log('[5/6] Rendering 1920x1080 VetTV News header cover...');
    const coverOut = path.join(ROOT, 'public', 'covers', `${slug}.png`);
    await generateCover({
      slug,
      image: coverTempPath,
      headline: coverHeadline,
      category,
      credit: coverCreditText,
      badge,
      outPath: coverOut,
    });
    coverRel = `covers/${slug}.png`;
    console.log(`      Saved: public/${coverRel}`);
  } else {
    console.warn('      No suitable real photograph found automatically — leaving cover blank for manual image selection.');
  }

  const { pubDate, publishedAt } = ctNowParts();
  const sourcesList = [
    { title: `${extracted.siteName}: ${extracted.title}`, url: sourceUrl },
    ...extracted.outboundLinks.slice(0, 4),
  ];
  if (coverCandidate?.creditUrl) {
    sourcesList.push({
      title: `Cover photo: ${coverCandidate.title}, by ${coverCandidate.author} (${coverCandidate.license})`,
      url: coverCandidate.creditUrl,
    });
  }

  const sourcesYaml = sourcesList
    .map((s) => `  - title: ${yamlStr(s.title)}\n    url: ${yamlStr(s.url)}`)
    .join('\n');

  const inlineMd = inlineImages
    .map(
      (img) =>
        `\n<figure>\n  <img src="${img.publicPath}" alt="${img.alt.replace(/"/g, '&quot;')}" loading="lazy" />\n  <figcaption>${img.credit} (<a href="${img.creditUrl}" target="_blank" rel="noopener noreferrer">Source</a>)</figcaption>\n</figure>\n`
    )
    .join('\n');

  const body = aiDraft?.body || [
    `<!-- DRAFT: No LLM API key (GEMINI_API_KEY / ANTHROPIC_API_KEY / OPENAI_API_KEY) was set. Review extracted facts below, write the story in VetTV house style, then set draft: false. -->`,
    '',
    extracted.description,
    inlineMd,
    '## Key Extracted Source Notes',
    '',
    extracted.bodyText.slice(0, 3500),
    '',
    `*Sources:* ${sourcesList.map((s) => `[${s.title}](${s.url})`).join(', ')}`,
    coverCandidate
      ? `\n*Cover photo:* ${coverCandidate.title}, by ${coverCandidate.author}, ${coverCandidate.license}, via [source](${coverCandidate.creditUrl}). Framed with the VetTV News header overlay.`
      : '',
  ].join('\n');

  const markdown = `---
title: ${yamlStr(finalTitle)}
description: ${yamlStr(finalDesc)}
summary: ${yamlStr(finalDesc)}
pubDate: ${pubDate}
publishedAt: ${publishedAt}
author: "Vet, VetTV Studios"
category: ${category}
type: ${finalType}
tags: [${finalTags.map((t) => yamlStr(t)).join(', ')}]
offTopic: true
trending: false
draft: ${isDraft}
${coverRel ? `cover: ${yamlStr(coverRel)}\n` : ''}sources:
${sourcesYaml}
---

${body.trim()}
`;

  const postPath = path.join(POSTS_DIR, `${slug}.md`);
  await fs.writeFile(postPath, markdown, 'utf8');
  console.log(`\nWrote article: src/content/posts/${slug}.md (draft: ${isDraft})`);

  // Also save research bundle to temp for inspection
  const researchOut = path.join(tmpDir, 'research.json');
  await fs.writeFile(researchOut, JSON.stringify({ extracted, candidates, inlineImages, slug, category }, null, 2));

  console.log('[6/6] Running site build verification (`npm run build`)...');
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
    cwd: ROOT,
    stdio: 'inherit',
  });

  const articleUrl = `https://news.vettvstudios.com/posts/${slug}/`;
  const xPost = aiDraft?.xPost
    ? `${aiDraft.xPost.trim()} ${articleUrl}`
    : `${finalTitle} #VetTVNews ${articleUrl}`;

  console.log('\n============================================================');
  console.log('READY TO POST');
  console.log(`Article:  src/content/posts/${slug}.md`);
  if (coverRel) console.log(`Cover:    public/${coverRel}`);
  console.log(`Live URL: ${articleUrl}`);
  console.log(`X Post:   ${xPost}`);
  console.log('============================================================\n');

  const doPr = args.includes('--pr');
  const doPublish = args.includes('--publish');
  if ((doPr || doPublish) && !isDraft) {
    const filesToStage = [`src/content/posts/${slug}.md`];
    if (coverRel) filesToStage.push(`public/${coverRel}`);
    if (inlineImages.length) filesToStage.push(`public/images/${slug}`);

    if (doPr) {
      const branch = `post/${slug.slice(0, 40)}`;
      execFileSync('git', ['checkout', '-b', branch], { cwd: ROOT, stdio: 'inherit' });
      execFileSync('git', ['add', ...filesToStage], { cwd: ROOT, stdio: 'inherit' });
      execFileSync('git', ['commit', '-m', `Publish: ${finalTitle}`], { cwd: ROOT, stdio: 'inherit' });
      execFileSync('git', ['push', '-u', 'origin', branch], { cwd: ROOT, stdio: 'inherit' });
      execFileSync(
        'gh',
        [
          'pr',
          'create',
          '--title',
          `Publish: ${finalTitle}`,
          '--body',
          `## Summary\n- Desk: \`${category}\`\n- Source: ${sourceUrl}\n- Real non-AI header image: ${coverCreditText || 'None'}\n\n## Ready-to-paste X Post\n\`\`\`\n${xPost}\n\`\`\``,
        ],
        { cwd: ROOT, stdio: 'inherit' }
      );
    } else if (doPublish) {
      execFileSync('git', ['add', ...filesToStage], { cwd: ROOT, stdio: 'inherit' });
      execFileSync('git', ['commit', '-m', `Publish: ${finalTitle}`], { cwd: ROOT, stdio: 'inherit' });
      execFileSync('git', ['push', 'origin', 'main'], { cwd: ROOT, stdio: 'inherit' });
    }
  } else if ((doPr || doPublish) && isDraft) {
    console.warn('Skipped git push/PR because draft: true (no LLM API key configured). Finish editing the draft or set GEMINI_API_KEY in .env first.');
  }
}

main().catch((err) => {
  console.error('\nError:', err.message);
  process.exit(1);
});
