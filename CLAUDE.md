# VetTV News: Agent & Newsroom Guide

Astro static site for https://news.vettvstudios.com (VetTV News Network). Vercel project `vettv-news` deploys `main` automatically on every push. A GitHub Action (`daily-rebuild.yml`) also rebuilds once a day so time-based homepage slots expire. Leave it alone.

## Build (must pass before any commit or PR)

```bash
npm ci
npm run build   # check-placeholders -> make-thumbs -> astro build (validates frontmatter) -> pagefind
```

Node >= 22.12. `npm run dev` serves http://localhost:4321/. A frontmatter mistake fails `astro build`, so fix the post and rerun the build. Don't skip the check.

## Editorial Rules

- Official and primary sources first. Verify every name, date, number, and quote against a primary or official source, and link them all.
- Never state a rumor as fact. Label rumors, leaks, and unverified reports as such, and label any opinion.
- Political stories must be fair, sourced, and non-defamatory: what happened, what each side has said, what happens next.
- If a key fact can't be verified, hold the story. Don't publish around the gap.
- **Real photography only:** Use real, non-AI-generated photos (Wikimedia Commons public domain/CC-BY/CC-BY-SA, official press/product photos, or Steam Store press art) with full attribution.
- Correct mistakes quickly with an update (`updatedNotice`).
- Spending money (paid images, paid APIs, subscriptions) needs Vet's OK first.
- Never force-push.

## Posts & Desks

One story per file: `src/content/posts/<slug>.md`. Before writing, search `src/content/posts` for the source URL and topic so the same story isn't published twice. For a follow-up, update the existing post.

Available `category` values (schema: `src/content.config.ts`):
`news | national | politics | world | business | tech | gaming | sports | entertainment | food | handhelds | windows | linux-steamos | macos | open-nt | deals | projects`

Frontmatter template:

```yaml
---
title: "Headline in Title Case"
description: "2-3 sentence lede: what happened, who said it, and when (with CT time if available)."
summary: "Same text as description."
pubDate: 2026-12-15
publishedAt: 2026-12-15T14:30:00-06:00   # CT: -06:00 Nov-Mar (CST), -05:00 Mar-Nov (CDT)
author: "Vet, VetTV Studios"
category: politics
type: news              # news | opinion | guide | review | deal | recipe
tags: ["congress", "policy", "us-house"]   # up to 3
offTopic: true
trending: false         # homepage Most Read picks; only Vet turns this on
draft: false
cover: "covers/<slug>.png"
sources:
  - title: "Official Primary Source Title, Date"
    url: "https://..."
  - title: "Cover photo: <what>, by <author>, <license>, <where>"
    url: "https://commons.wikimedia.org/wiki/File:..."
---
```

Optional fields: `featured`, `featuredUntil` (defaults to 48h for news, 5d for guides/reviews), `updatedNotice`, `supersededBy`, `platforms`, `seoTitle`, `order`, `price`, `listPrice`, `dealEndsAt`.

## Link-to-Article & Real Non-AI Cover Tools

See `PROMPTS/PUBLISH-FROM-LINK.md` for the complete link-to-post workflow. All tools run natively in Node.js (zero Python required):

1. **Find real non-AI photos** (Wikimedia Commons + official Steam/press/OG images):
   ```bash
   npm run find-images -- --query "<topic>" --url "<source-url>" --download-dir tmp/photos
   ```
2. **Generate 1920x1080 broadcast header cover** (`public/covers/<slug>.png`):
   ```bash
   npm run make-cover -- \
     --slug "<slug>" \
     --image "tmp/photos/candidate-1.jpg" \
     --headline "<short 4-9 word headline>" \
     --category "<desk>" \
     --credit "Photo: <photographer/source> (<license>)" \
     [--badge BREAKING | LEAK | OPINION | EXCLUSIVE | UNVERIFIED]
   ```
3. **End-to-end URL publisher** (fetches link, checks duplicates, finds real images, builds cover, drafts if LLM key is set, runs `npm run build`, optionally opens PR or pushes):
   ```bash
   npm run publish-url -- "<https://source-url>" --category <desk> [--pr | --publish]
   ```

Thumbnails (`public/covers/thumbs/*.webp`) are generated automatically at build time — never commit them.

## Memorial & Obituary Articles (Saved VetTV News Card Style)

When writing obituary or memorial news articles:
- **Always use a verified Public Domain or Creative Commons (`CC BY` / `CC BY-SA`) real portrait** (e.g., Wikimedia Commons, U.S. government/DoD archives). Never republish copyrighted wire photos (Getty, AP, Reuters, EPA) or third-party newspaper memorial cards with publisher watermarks.
- **VetTV News Dark-Studio Memorial Card Style (Gemini Shared Style):**
  `https://gemini.google.com/shared-style/c1b5bcac-f2d5-4d3a-abcb-71fe51d45b27.Hg8DdeU9IulsBb23WtT1BA`
- Attach the real licensed portrait to that Gemini Shared Style to produce a matching `YYYY–YYYY` dark-studio tribute card with the subject's name, `VN VetTV NEWS` badge, and exact photographer/license credit, then save the optimized JPEG under `public/images/<slug>/` for inline and social use alongside the standard 1920x1080 `make-cover` header.

## House Style

- Open with what happened, who said it, and when (CT time when available).
- Link primary sources first (court filings, bills, press releases, GitHub releases, official statements), secondary coverage after.
- Quote officials and release notes accurately, keep quotes concise, and attribute every claim.
- Internal links are root-relative: `/posts/<slug>/`.
- Use `## ` sections when covering multiple angles.
- End every post with an italic `*Sources:*` line linking every source, then an italic `*Cover photo:*` credit line.

## Commits, Pull Requests & X Posts

- New posts: `Publish: <headline>`.
- Changes: `Update: <what changed>`.
- When opening a PR, include a ready-to-paste X post (<= 256 characters including hashtags and `https://news.vettvstudios.com/posts/<slug>/`).

## Dual-Remote & Azure DevOps CI/CD

- **Azure DevOps Repo (`azure` remote):** `https://dev.azure.com/vet0298/VetTV-Studios/_git/vettv-news`
- **GitHub Mirror (`origin` remote):** `https://github.com/VetTV-Studios/vettv-news.git`
- Always push `main` to both remotes (`git push azure main && git push origin main`) so VetTV News is never dependent on a single Git host.
- `azure-pipelines.yml` is the primary CI/CD and production deployer to Vercel (`prj_etz1Dskwi1F25ownh9CqaQ95V8NV`, team `team_jmNsmk8zB7ZhFrvOBx42MQzd`) via encrypted `VERCEL_TOKEN`, running build/test/UTF-8 verification, archiving `dist`, and handling the daily 5 AM CT rebuild. Automatic GitHub Vercel deploys are disabled in `vercel.json` (`git.deploymentEnabled: false`) so GitHub remains a clean backup mirror without duplicate builds.

## Never

- Add placeholder tracker rows in `src/data/*.json` or pages containing `PUBLISH_BLOCKER:DRAFT`.
- Commit secrets (`.env*` is gitignored).
- Use AI-generated images as news photography.
