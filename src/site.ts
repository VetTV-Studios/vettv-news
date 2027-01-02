export const SITE = {
  name: 'VetTV News',
  network: 'VetTV News Network',
  tagline: 'Independent news network covering national, politics, tech, gaming, sports, business, and entertainment — reported and sourced.',
  youtube: 'https://www.youtube.com/@VetTVHandheld',
  email: 'vet@vettvstudios.com',
  location: 'Tama, Iowa',
};

export const WIRE_API_BASE = 'https://vettv-news-wire-monitor.vetgaming1982.workers.dev';

export const ADSENSE = {
  client: 'ca-pub-4379783347692696',
  slots: {
    leaderboard: import.meta.env.PUBLIC_ADSENSE_SLOT_LEADERBOARD || '3517944613',
    sidebar: import.meta.env.PUBLIC_ADSENSE_SLOT_SIDEBAR || '1993109954',
    inArticle: import.meta.env.PUBLIC_ADSENSE_SLOT_IN_ARTICLE || '3365755589',
    multiplex: import.meta.env.PUBLIC_ADSENSE_SLOT_MULTIPLEX || '2129850489',
  },
};

// Official accounts (given by Vet). Icons are clean inline glyphs.
export const SOCIALS = [
  { k: 'youtube', name: 'YouTube', handle: '@VetTVHandheld', href: 'https://www.youtube.com/@VetTVHandheld', d: '<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9v6l5-3z" fill="#0f051a"/>' },
  { k: 'x', name: 'X', handle: '@The_VetX', href: 'https://x.com/The_VetX', d: '<path d="M4 4l16 16M20 4 4 20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' },
  { k: 'threads', name: 'Threads', handle: '@vettvstudios', href: 'https://www.threads.com/@vettvstudios', d: '<circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.6 12v1.4a2.6 2.6 0 0 0 5.2 0V12a8.8 8.8 0 1 0-3.4 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
  { k: 'instagram', name: 'Instagram', handle: '@vettvstudios', href: 'https://www.instagram.com/vettvstudios/', d: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor"/>' },
  { k: 'facebook', name: 'Facebook', handle: 'VetGamingTV', href: 'https://www.facebook.com/VetGamingTV/', d: '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.6V21z" fill="currentColor"/>' },
];

// All news network desks & beats (every URL slug preserved; new desks added).
export const CATS: Record<string, string> = {
  news: 'Latest',
  national: 'National',
  politics: 'Politics',
  world: 'World',
  business: 'Business',
  tech: 'Tech',
  gaming: 'Gaming',
  sports: 'Sports',
  entertainment: 'Entertainment',
  food: 'Food & Recipes',
  handhelds: 'Handhelds',
  windows: 'Windows',
  'linux-steamos': 'Linux & SteamOS',
  macos: 'macOS',
  'open-nt': 'Open NT',
  deals: 'Deals',
  projects: 'Projects',
  movies: 'Movies',
  streaming: 'Streaming',
  consoles: 'Consoles & Retro',
  wrestling: 'WWE & AEW',
  android: 'Android & ChromeOS',
  weather: 'Weather',
  creators: 'Creators & Social',
};

// Desk-specific accent colors for crisp editorial hierarchy.
export const CAT_COLOR: Record<string, string> = {
  news: '#7c1d9e',
  national: '#b91c1c',
  politics: '#1d4ed8',
  world: '#0f766e',
  business: '#b45309',
  tech: '#6d28d9',
  gaming: '#be185d',
  sports: '#15803d',
  entertainment: '#a21caf',
  food: '#c2410c',
  handhelds: '#0284c7',
  windows: '#0369a1',
  'linux-steamos': '#0e7490',
  macos: '#475569',
  'open-nt': '#4f46e5',
  deals: '#047857',
  projects: '#7e22ce',
  movies: '#9f1239',
  streaming: '#7c3aed',
  consoles: '#e11d48',
  wrestling: '#d97706',
  android: '#16a34a',
  weather: '#0284c7',
  creators: '#db2777',
};

export const TYPE_LABEL: Record<string, string> = {
  news: 'News',
  opinion: 'Opinion',
  guide: 'Guide',
  review: 'Review',
  deal: 'Deal',
  recipe: 'Recipe',
};

// Top-level desktop desk bar: fits cleanly inside 1280px with zero overflow.
export const SECTION_NAV: [string, string][] = [
  ['news', 'Latest'],
  ['national', 'National'],
  ['politics', 'Politics'],
  ['movies', 'Movies'],
  ['streaming', 'Streaming'],
  ['tech', 'Tech'],
  ['gaming', 'Gaming'],
  ['consoles', 'Consoles'],
  ['sports', 'Sports'],
  ['weather', 'Weather'],
  ['deals', 'Deals'],
];

// Secondary desks & specialty beats in the "More" dropdown and mobile drawer.
export const NAV_MORE: [string, string][] = [
  ['world', 'World'],
  ['business', 'Business'],
  ['entertainment', 'Entertainment'],
  ['wrestling', 'WWE & AEW'],
  ['creators', 'Creators & Social'],
  ['handhelds', 'Handhelds'],
  ['windows', 'Windows'],
  ['linux-steamos', 'Linux & SteamOS'],
  ['macos', 'macOS'],
  ['android', 'Android & ChromeOS'],
  ['open-nt', 'Open NT'],
  ['food', 'Food & Recipes'],
  ['closings', 'School Closings'],
  ['projects', 'Projects'],
  ['guides', 'Guides'],
  ['reviews', 'Reviews'],
  ['upcoming', 'Release Trackers'],
  ['this-day-in-history', 'This Day in History'],
  ['sunday-comics', 'Sunday Comics'],
  ['videos', 'Videos'],
  ['tags', 'Topics'],
  ['archive', 'Full Archive'],
];

export const NAV_PRIMARY = SECTION_NAV;

export const url = (p = '') => {
  const b = import.meta.env.BASE_URL.replace(/\/$/, '');
  p = p.replace(/^\/|\/$/g, '');
  return p ? `${b}/${p}/` : `${b}/`;
};

export const asset = (p: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');

// Responsive cover thumbnails generated by scripts/make-thumbs.mjs at build time.
export const COVER_WIDTHS = [320, 640, 960, 1280];
export const coverSrc = (cover: string, w: number) =>
  cover.startsWith('covers/')
    ? asset(`covers/thumbs/${cover.slice(7).replace(/\.(png|jpe?g|webp)$/i, '')}-${w}.webp`)
    : asset(cover);
export const coverSrcset = (cover: string, widths: number[] = COVER_WIDTHS) =>
  cover.startsWith('covers/')
    ? widths.map((w) => `${coverSrc(cover, w)} ${w}w`).join(', ')
    : undefined;

export const slugifyTag = (tag: string) =>
  tag.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || tag.trim().toLowerCase();

// Lightweight 1200x675 JPEG Open Graph / Twitter Card image generated at build time.
export const ogImageMeta = (image?: string) => {
  if (image && image.startsWith('covers/')) {
    const base = image.slice(7).replace(/\.(png|jpe?g|webp)$/i, '');
    return { path: asset(`covers/og/${base}.jpg`), width: 1200, height: 675, type: 'image/jpeg' };
  }
  const svgMatch = image?.match(/^images\/([^/]+)\.svg$/i);
  if (svgMatch) {
    return { path: asset(`covers/og/svg-${svgMatch[1]}.jpg`), width: 1200, height: 675, type: 'image/jpeg' };
  }
  if (image) {
    const type = /\.jpe?g$/i.test(image) ? 'image/jpeg' : /\.webp$/i.test(image) ? 'image/webp' : 'image/png';
    return { path: asset(image), width: 1200, height: 630, type };
  }
  return { path: asset('brand/og-default-1200x630.png'), width: 1200, height: 630, type: 'image/png' };
};

export const fmt = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatByline = (author = 'Vet') =>
  /VetTV\s+(Studios|News)/i.test(author) ? author : `${author}, VetTV Studios`;

export const showTypeBadge = (category: string, type?: string) => {
  if (!type || type === 'news') return '';
  if (category === 'deals' && type === 'deal') return '';
  return type;
};

// Newest day first; same day: explicit `order` (higher first), then publishedAt, then id.
type P = { id: string; data: { pubDate: Date; publishedAt?: Date; order?: number } };
export const sortPosts = <T extends P>(p: T[]) =>
  p.sort(
    (a, b) =>
      (+b.data.pubDate - +a.data.pubDate) ||
      ((b.data.order ?? 0) - (a.data.order ?? 0)) ||
      ((+(b.data.publishedAt ?? 0)) - (+(a.data.publishedAt ?? 0))) ||
      a.id.localeCompare(b.id)
  );

export const publishedOn = (d: { publishedAt?: Date; pubDate: Date }) => d.publishedAt ?? d.pubDate;
export const readMins = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 230));

export const relativeAgo = (d: Date): string | null => {
  const mins = Math.max(0, Math.round((Date.now() - +d) / 60000));
  if (mins < 60) return mins <= 1 ? 'Just now' : `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 48) return hrs === 1 ? '1h ago' : `${hrs}h ago`;
  return null;
};

export const ago = (d: Date) => relativeAgo(d) ?? fmt(d);

export const mostRead = <T extends { id: string; data: { trending?: boolean; sample?: boolean } }>(
  posts: T[],
  exclude?: string,
  limit = 6
) => {
  const pool = posts.filter((p) => p.id !== exclude && !p.data.sample);
  const picks = pool.filter((p) => p.data.trending).slice(0, 3);
  const picked = new Set(picks.map((p) => p.id));
  return [...picks, ...pool.filter((p) => !picked.has(p.id))].slice(0, limit);
};

export const CAT_DESC: Record<string, string> = {
  news: 'Every breaking story and report across VetTV News, newest first — national, politics, tech, gaming, sports, business, and more.',
  national: 'U.S. national reporting: major weather emergencies, public health, aviation, courts, and breaking stories across the country.',
  politics: 'Congress, the White House, the Supreme Court, elections, and federal policy — sourced from official filings and primary records.',
  world: 'International developments, global security, trade, and cross-border technology regulation.',
  business: 'Markets, IPOs, corporate earnings, mergers, leadership changes, and the economics behind major industries.',
  tech: 'AI, platforms, hardware, semiconductors, cybersecurity, and the companies shaping modern computing.',
  gaming: 'PC, console, cloud, retro, and emulation news — major releases, platform shifts, studio updates, and industry reporting.',
  sports: 'Live leagues, motorsport, combat sports, wrestling, sports media rights, and major athletic events.',
  entertainment: 'Film, television, streaming platforms, music, and the creator economy.',
  food: 'Hearty comfort food, weeknight dinners, grilling favorites, and step-by-step recipes from the VetTV News kitchen.',
  handhelds: 'Steam Deck, ROG Ally, Legion Go, Xbox Ally, Steam Frame, and portable gaming PCs: hardware, firmware, and tuning.',
  windows: 'Windows 11 builds, security patches, PC gaming updates, and Xbox on PC.',
  'linux-steamos': 'SteamOS, Bazzite, CachyOS, Proton, and Decky: releases, kernel updates, and Linux gaming compatibility.',
  macos: 'macOS releases, Apple Silicon gaming, ports, OpenCore Legacy Patcher, and Mac tinkering.',
  'open-nt': 'Open-source Windows-compatible operating systems: ReactOS, NT forks, and compatibility projects.',
  deals: 'Verified game, hardware, and freebie deals with real prices, discounts, and expiration deadlines.',
  projects: "Dev logs, builds, and progress reports from VetTV Studios' own software and engineering experiments.",
  movies: 'Hollywood theatrical releases, box office, trailers, upcoming release calendar, and new movie release reviews.',
  streaming: 'Netflix, Paramount+, DirecTV Stream, Peacock, Prime Video, Apple TV+, YouTube TV, Hulu, and Max updates and originals.',
  consoles: 'Xbox, Nintendo, PlayStation, SEGA, retro console hardware, game preservation, and emulation releases.',
  wrestling: 'WWE, AEW, NXT, ROH, pay-per-view results, contract news, and pro-wrestling analysis.',
  android: 'Android, GoogleBook / ChromeOS, Pixel hardware, mobile OS updates, and app ecosystem reporting.',
  weather: 'Tama, Iowa local forecasts, active county advisories, and U.S. national severe weather coverage.',
  creators: 'Twitch, YouTube, Kick, Rumble, X, Threads, Facebook, Instagram, Bluesky, and Mastodon platform news.',
};

export const HOME_FEED_SIZE = 18;
export const ARCHIVE_PAGE_SIZE = 24;
export const CATEGORY_PAGE_SIZE = 18;
const FEATURED_NEWS_MS = 48 * 60 * 60 * 1000;
const FEATURED_GUIDE_MS = 5 * 24 * 60 * 60 * 1000;

const GUIDE_TYPES = new Set(['guide', 'review']);
const GUIDE_TAGS = new Set(['guide', 'guides', 'explainer', 'explainers', 'how-to', 'howto']);

export const featuredWindowMs = (data: { type?: string; tags?: string[]; category?: string }) => {
  const type = (data.type || '').toLowerCase();
  const tags = (data.tags || []).map((t) => t.toLowerCase());
  if (GUIDE_TYPES.has(type) || tags.some((t) => GUIDE_TAGS.has(t))) return FEATURED_GUIDE_MS;
  return FEATURED_NEWS_MS;
};

export const isFeaturedEligible = <T extends {
  data: { featured?: boolean; featuredUntil?: Date; publishedAt?: Date; pubDate: Date; type?: string; tags?: string[]; category?: string };
}>(post: T, now = Date.now()) => {
  if (!post.data.featured) return false;
  const until = post.data.featuredUntil
    ? +post.data.featuredUntil
    : +publishedOn(post.data) + featuredWindowMs(post.data);
  return now <= until;
};

export const pickFeaturedPost = <T extends {
  id: string;
  data: { featured?: boolean; featuredUntil?: Date; publishedAt?: Date; pubDate: Date; order?: number; type?: string; tags?: string[]; category?: string };
}>(posts: T[], now = Date.now()): T | undefined => {
  const eligible = posts.filter((p) => isFeaturedEligible(p, now));
  return (eligible.length ? sortPosts([...eligible]) : posts)[0];
};

type Superseded = { url: string; title?: string } | string;
export const normalizeSupersededBy = (data: {
  supersededBy?: Superseded;
  supersededByTitle?: string;
}): { href: string; title?: string } | undefined => {
  const raw = data.supersededBy;
  if (!raw) return;
  const hrefIn = typeof raw === 'string' ? raw : raw.url;
  const title = (typeof raw === 'string' ? undefined : raw.title) || data.supersededByTitle;
  if (!hrefIn) return;
  const href =
    /^(https?:)?\/\//i.test(hrefIn) || hrefIn.startsWith('mailto:')
      ? hrefIn
      : url(hrefIn.replace(/^\//, ''));
  return { href, title };
};
