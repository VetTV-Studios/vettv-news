# VetTV News — Link-to-Article Publishing Prompt & Tool Guide

Use either **Method 1 (Paste a Link to Antigravity / AI Agent)** — zero extra API keys needed — or **Method 2 (One-Command Local CLI)** to turn any news link into a sourced, verified, published VetTV News article with **real, non-AI-generated photography** and a branded **1920x1080** header cover.

---

## Method 1: Copy-Paste Prompt for Antigravity (or Claude / Codex)

Whenever you find a breaking story, announcement, or press release, paste this prompt with your link:

> **Prompt:**
> Publish this link to VetTV News (`VetTV-Studios/vettv-news`):
> **Link:** `<PASTE URL HERE>`
> **Optional desk/angle:** `<auto or national | politics | world | business | tech | gaming | sports | entertainment | handhelds | windows | linux-steamos | macos | open-nt | deals | projects>`
> **Publish mode:** `PR` *(change to `PUSH DIRECT TO MAIN` if you want immediate live deploy)*
>
> Follow `PROMPTS/PUBLISH-FROM-LINK.md` and `CLAUDE.md` strictly:
> 1. Fetch and read the linked source AND track down primary/official sources (court filings, press releases, official posts, release notes, league/agency statements). Cross-check every name, date, quote, and figure.
> 2. Search `src/content/posts/` for the URL and topic so we never duplicate an existing story (if it's a follow-up, update the existing post with `updatedNotice`).
> 3. Find **REAL, non-AI-generated photographs** using `node scripts/find-real-images.mjs --url "<URL>" --query "<topic keywords>" --download-dir <tmp>` (Wikimedia Commons public domain / CC-BY / CC-BY-SA, official press/product photos, or official Steam Store art). Never generate AI images for news photography.
> 4. Generate the **1920x1080** branded VetTV News header cover at `public/covers/<slug>.png` using:
>    ```bash
>    node scripts/make-cover.mjs --slug "<slug>" --image "<downloaded-real-photo>" --headline "<short 4-9 word cover headline>" --category "<desk>" --credit "Photo: <photographer/source> (<license>)" [--badge BREAKING|LEAK|OPINION|UNVERIFIED]
>    ```
>    If a second distinct real photo adds value to the story, save it to `public/images/<slug>/image-1.jpg` and embed it inside a `<figure>` with full photographer/source credit.
> 5. Write a thorough, original, fair article in VetTV News house style at `src/content/posts/<slug>.md`:
>    - Crisp Title Case headline, 2–3 sentence lede (`description` & `summary`), accurate Central Time `publishedAt`, valid `category`, `type`, up to 3 `tags`, complete `sources` list (primary sources first + cover photo credit URL).
>    - Open with what happened, who said it, and when. Use clean `## ` sections, short direct quotes with inline links, fair multi-side reporting for politics, and close with `*Sources:*` and `*Cover photo:*`.
> 6. Run `npm run build` and verify zero errors (thumbnails + Astro build + Pagefind search index).
> 7. Commit (`Publish: <headline>`), push, and open a Pull Request (or push to `main` if requested so Vercel auto-deploys to `https://news.vettvstudios.com`). Return the live URL and a ready-to-paste X post (<= 256 characters including link & hashtags).

---

## Method 2: One-Command Local CLI (`npm run publish-url`)

Run right from your terminal inside `vettv-news`:

```powershell
# Research + real non-AI photos + 1920x1080 cover + full draft (auto-written if GEMINI_API_KEY, ANTHROPIC_API_KEY, or OPENAI_API_KEY is in .env)
npm run publish-url -- "https://example.com/news-story"

# Specify a desk, custom Wikimedia photo query, optional badge, and open a GitHub PR automatically:
npm run publish-url -- "https://example.com/news-story" --category sports --image-query "Formula 1 race car" --badge BREAKING --pr

# Publish straight to main (Vercel deploys live in ~60 seconds):
npm run publish-url -- "https://example.com/news-story" --category politics --publish
```

### Optional `.env` setup (gitignored — never commit `.env`)
```env
# Pick any ONE for fully autonomous CLI drafting (optional when using Antigravity/Claude):
GEMINI_API_KEY=your_google_ai_studio_key
# ANTHROPIC_API_KEY=your_anthropic_key
# OPENAI_API_KEY=your_openai_key

# Optional free Pexels photography fallback (Wikimedia Commons + source/Steam press photos work with ZERO keys):
# PEXELS_API_KEY=your_pexels_key
```

---

## Standalone Helper Commands

```powershell
# Search & download real non-AI photo candidates with full license/author credits:
npm run find-images -- --query "United States Supreme Court" --url "https://..." --download-dir tmp/photos

# Build a 1920x1080 VetTV News header cover from any real photo (pure Node.js, no Python needed):
npm run make-cover -- --slug "my-story" --image "tmp/photos/candidate-1.jpg" --headline "Supreme Court Rules on Border Case" --category politics --credit "Photo: Wikimedia Commons (CC BY-SA 4.0)"
```

---

## Memorial & Obituary Card Workflow

For celebrity, public-figure, or industry memorial articles, pair our standard 1920x1080 `make-cover` broadcast header with our saved **VetTV News dark-studio memorial portrait card** style:

- **Saved Gemini Shared Style:** https://gemini.google.com/shared-style/c1b5bcac-f2d5-4d3a-abcb-71fe51d45b27.Hg8DdeU9IulsBb23WtT1BA
- **Source Photo Rule:** Always upload a verified **Public Domain** or **Creative Commons (`CC BY` / `CC BY-SA`)** real photograph (Wikimedia Commons, official U.S. federal/military archives) as the base portrait — never copyrighted wire photos (Getty, AP, Reuters, EPA) or watermarked newspaper cards.
- **Card Details:** Include `YYYY–YYYY`, the person's full name, the exact underlying photo credit/license line, and the minimal `VN VetTV NEWS` mark. Optimize the finished card into `public/images/<slug>/` for inline article placement and social sharing.
