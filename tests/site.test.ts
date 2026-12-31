import assert from "node:assert/strict";
import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Load src/site.ts with a stubbed import.meta.env so Node's native test runner
// can verify pure helpers without modifying Vite's static env replacement.
const here = path.dirname(fileURLToPath(import.meta.url));
const siteSrc = fs
  .readFileSync(path.join(here, "../src/site.ts"), "utf8")
  .replaceAll("import.meta.env", "({ BASE_URL: '/' })");
const jsSrc = stripTypeScriptTypes(siteSrc);
const dataUrl = `data:text/javascript;base64,${Buffer.from(jsSrc, "utf8").toString("base64")}`;
const { slugifyTag, relativeAgo, ago, ogImageMeta } = await import(dataUrl);

test("slugifyTag merges case and punctuation variants", () => {
  assert.equal(slugifyTag("PlayStation"), slugifyTag("playstation"));
  assert.equal(slugifyTag("Windows 11"), "windows-11");
  assert.equal(slugifyTag("Windows 11"), slugifyTag("windows-11"));
  assert.equal(slugifyTag("  Lenovo Legion  "), "lenovo-legion");
  assert.equal(slugifyTag("Steam Deck"), slugifyTag("steam-deck"));
});

test("relativeAgo returns relative string under 48h and null at/over 48h", () => {
  assert.equal(relativeAgo(new Date(Date.now() - 30 * 1000)), "Just now");
  assert.equal(relativeAgo(new Date(Date.now() - 15 * 60 * 1000)), "15m ago");
  assert.equal(relativeAgo(new Date(Date.now() - 60 * 60 * 1000)), "1h ago");
  assert.equal(relativeAgo(new Date(Date.now() - 12 * 60 * 60 * 1000)), "12h ago");
  const old = new Date(Date.now() - 72 * 60 * 60 * 1000);
  assert.equal(relativeAgo(old), null);
  assert.equal(typeof ago(old), "string");
});

test("ogImageMeta maps SVG editorial covers to JPEG OG cards", () => {
  assert.deepEqual(ogImageMeta("images/test.svg"), {
    path: "/covers/og/svg-test.jpg",
    width: 1200,
    height: 675,
    type: "image/jpeg",
  });
  assert.deepEqual(ogImageMeta("covers/sample-story.png"), {
    path: "/covers/og/sample-story.jpg",
    width: 1200,
    height: 675,
    type: "image/jpeg",
  });
  assert.deepEqual(ogImageMeta(undefined), {
    path: "/brand/og-default-1200x630.png",
    width: 1200,
    height: 630,
    type: "image/png",
  });
});
