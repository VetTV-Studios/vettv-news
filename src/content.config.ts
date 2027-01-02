import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
export const CATEGORIES = [
  'news',
  'national',
  'politics',
  'world',
  'business',
  'tech',
  'gaming',
  'sports',
  'entertainment',
  'food',
  'handhelds',
  'windows',
  'linux-steamos',
  'macos',
  'open-nt',
  'deals',
  'projects',
  'movies',
  'streaming',
  'consoles',
  'wrestling',
  'android',
  'weather',
  'creators',
] as const;
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(), description: z.string(), pubDate: z.coerce.date(), publishedAt: z.coerce.date().optional(), order: z.number().optional(),
    author: z.string().default('Vet'), category: z.enum(CATEGORIES), tags: z.array(z.string()).default([]),
    cover: z.string().optional(), featured: z.boolean().default(false), sample: z.boolean().default(false), noAds: z.boolean().default(false),
    source: z.string().optional(), summary: z.string().optional(), seoTitle: z.string().optional(), offTopic: z.boolean().default(false),
    type: z.enum(['news','opinion','guide','review','deal','recipe']).default('news'), trending: z.boolean().default(false), draft: z.boolean().default(false), platforms: z.array(z.string()).default([]),
    // Deal posts (optional): structured prices in USD and an optional end time.
    // Absent on all existing posts, which keep the text-only price treatment.
    price: z.number().optional(), listPrice: z.number().optional(), dealEndsAt: z.coerce.date().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    // Homepage featured slot. If featuredUntil is omitted, eligibility expires 48 hours
    // after publishedAt/pubDate for news, or 5 days for guides, reviews and explainers.
    featuredUntil: z.coerce.date().optional(),
    // Post "Updated" banner. supersededBy may be a URL/path string or { url, title }.
    updatedNotice: z.string().optional(),
    supersededBy: z.union([
      z.string(),
      z.object({ url: z.string(), title: z.string().optional() }),
    ]).optional(),
    supersededByTitle: z.string().optional(),
  }),
});
export const TYPES = ['news','opinion','guide','review','deal','recipe'] as const;
// Trackers: src/data/*.json (seed data from Article Desk, kept verbatim; snake_case). No id field, so the parser derives one from the title.
// A date is only shown when status is 'confirmed'; otherwise `window` text if present, else TBA.
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const parser = (text: string) => JSON.parse(text).map((r: any, i: number) => ({ id: `${String(i + 1).padStart(2, '0')}-${slug(r.title)}`, ...r }));
const row = z.object({
  title: z.string().min(1), platforms: z.array(z.string()).min(1), date: z.coerce.date().nullable(), window: z.string().optional(),
  status: z.enum(['confirmed', 'rumored', 'TBA']), source_url: z.string().url(), source_name: z.string().optional(),
  last_verified: z.coerce.date(), note: z.string().optional(), placeholder: z.boolean().default(false),
});
const upcoming = defineCollection({ loader: file('src/data/upcoming.json', { parser }), schema: row });
const softLaunches = defineCollection({ loader: file('src/data/soft-launches.json', { parser }), schema: row.extend({ region: z.array(z.union([z.string().regex(/^[A-Z]{2}$/), z.literal('others')])).min(1) }) });
const delistings = defineCollection({ loader: file('src/data/delistings.json', { parser }), schema: row });
export const collections = { posts, upcoming, softLaunches, delistings };
