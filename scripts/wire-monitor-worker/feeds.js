// Curated multi-beat RSS/Atom feed catalog for VetTV News 24/7 Cloudflare Wire Monitor.
// Fast-lane runs every 15-minute cron tick (~10 feeds + NWS weather endpoints).
// Beat shards rotate 1 shard per 15-minute tick so total subrequests stay well under Cloudflare's 50/invocation limit.

export const WEATHER_CONFIG = {
  location: 'Tama, Iowa',
  lat: 41.9636,
  lon: -92.5774,
  userAgent: 'VetTVNewsWire/1.0 (https://news.vettvstudios.com; vet@vettvstudios.com)',
  localAlertsUrl: 'https://api.weather.gov/alerts/active?point=41.9636,-92.5774',
  pointsUrl: 'https://api.weather.gov/points/41.9636,-92.5774',
  nationalAlertsUrl: 'https://api.weather.gov/alerts/active?status=actual&severity=Extreme,Severe',
};

export const SCHOOL_CLOSING_RESOURCES = [
  { name: 'KCCI 8 School Closings (Des Moines / Central IA)', url: 'https://www.kcci.com/weather/closings' },
  { name: 'WHO 13 Closings & Delays (Iowa)', url: 'https://who13.com/weather/closings/' },
  { name: 'KCRG TV9 Closings (Cedar Rapids / Eastern IA)', url: 'https://www.kcrg.com/weather/closings/' },
  { name: 'South Tama County Community School District', url: 'https://www.s-tama.k12.ia.us/' },
  { name: 'NWS Des Moines Weather Forecast Office', url: 'https://www.weather.gov/dmx/' },
];

// Fast-lane breaking feeds — checked on every 15-minute tick
export const FAST_LANE_FEEDS = [
  { id: 'radioiowa', name: 'Radio Iowa', beat: 'local', url: 'https://www.radioiowa.com/feed/', fast: true },
  { id: 'kcrg-local', name: 'KCRG TV9 (Eastern IA)', beat: 'local', url: 'https://www.kcrg.com/arc/outboundfeeds/rss/?outputType=xml', fast: true },
  { id: 'who13-local', name: 'WHO 13 Des Moines', beat: 'local', url: 'https://who13.com/feed/', fast: true },
  { id: 'iowa-dispatch', name: 'Iowa Capital Dispatch', beat: 'local', url: 'https://iowacapitaldispatch.com/feed/', fast: true },
  { id: 'npr-news', name: 'NPR News', beat: 'national', url: 'https://feeds.npr.org/1001/rss.xml', fast: true },
  { id: 'bbc-world', name: 'BBC World', beat: 'world', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', fast: true },
  { id: 'pbs-newshour', name: 'PBS NewsHour', beat: 'politics', url: 'https://www.pbs.org/newshour/feeds/rss/headlines', fast: true },
  { id: 'guardian-world', name: 'The Guardian World', beat: 'world', url: 'https://www.theguardian.com/world/rss', fast: true },
  { id: 'defense-gov', name: 'U.S. Dept. of Defense', beat: 'military', url: 'https://www.defense.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=945&max=10', fast: true },
  { id: 'taskandpurpose', name: 'Task & Purpose', beat: 'military', url: 'https://taskandpurpose.com/feed/', fast: true },
  { id: 'breakingdefense', name: 'Breaking Defense', beat: 'military', url: 'https://breakingdefense.com/feed/', fast: true },
  { id: 'npr-politics', name: 'NPR Politics', beat: 'politics', url: 'https://feeds.npr.org/1014/rss.xml', fast: true },
];

// 4 rotating shards (1 shard per 15-minute tick = full 60-feed sweep every hour)
export const SHARDS = [
  // Shard 0: Streaming Services, Movies, TV, Celebrity & Entertainment
  [
    { id: 'variety', name: 'Variety', beat: 'entertainment', url: 'https://variety.com/feed/' },
    { id: 'deadline', name: 'Deadline', beat: 'movies', url: 'https://deadline.com/feed/' },
    { id: 'thr', name: 'The Hollywood Reporter', beat: 'movies', url: 'https://www.hollywoodreporter.com/feed/' },
    { id: 'thewrap', name: 'TheWrap', beat: 'tv', url: 'https://www.thewrap.com/feed/' },
    { id: 'indiewire', name: 'IndieWire', beat: 'movies', url: 'https://www.indiewire.com/feed/' },
    { id: 'rogerebert', name: 'RogerEbert.com', beat: 'movie-reviews', url: 'https://www.rogerebert.com/feed' },
    { id: 'cartoonbrew', name: 'Cartoon Brew', beat: 'entertainment', url: 'https://www.cartoonbrew.com/feed' },
    { id: 'collider', name: 'Collider', beat: 'movies', url: 'https://collider.com/feed/' },
    { id: 'cordcutters', name: 'Cord Cutters News', beat: 'streaming', url: 'https://cordcuttersnews.com/feed/' },
    { id: 'decider', name: 'Decider (Streaming)', beat: 'streaming', url: 'https://decider.com/feed/' },
    { id: 'whats-on-netflix', name: "What's on Netflix", beat: 'streaming', url: 'https://www.whats-on-netflix.com/feed/' },
    { id: 'avclub', name: 'The A.V. Club', beat: 'tv', url: 'https://www.avclub.com/rss' },
    { id: 'eonline', name: 'E! Online', beat: 'celebrity', url: 'https://www.eonline.com/syndication/feeds/rssfeeds/topstories.xml' },
  ],
  // Shard 1: Gaming, Consoles (Xbox/PlayStation/Nintendo/SEGA) & Retro + Emulation Releases
  [
    { id: 'xbox-wire', name: 'Xbox Wire', beat: 'xbox', url: 'https://news.xbox.com/en-us/feed/' },
    { id: 'ps-blog', name: 'PlayStation Blog', beat: 'playstation', url: 'https://blog.playstation.com/feed/' },
    { id: 'mynintendonews', name: 'My Nintendo News', beat: 'nintendo', url: 'https://mynintendonews.com/feed/' },
    { id: 'nintendoeverything', name: 'Nintendo Everything', beat: 'nintendo', url: 'https://nintendoeverything.com/feed/' },
    { id: 'gematsu', name: 'Gematsu', beat: 'gaming', url: 'https://www.gematsu.com/feed' },
    { id: 'vgc', name: 'Video Games Chronicle', beat: 'gaming', url: 'https://www.videogameschronicle.com/feed/' },
    { id: 'eurogamer', name: 'Eurogamer', beat: 'gaming', url: 'https://www.eurogamer.net/feed' },
    { id: 'pcgamer', name: 'PC Gamer', beat: 'gaming', url: 'https://www.pcgamer.com/rss/' },
    { id: 'retrorgb', name: 'RetroRGB', beat: 'retro', url: 'https://www.retrorgb.com/feed' },
    { id: 'gh-pcsx2', name: 'PCSX2 Releases', beat: 'retro', url: 'https://github.com/PCSX2/pcsx2/releases.atom' },
  ],
  // Shard 2: Windows, macOS, GoogleBook OS, Linux Distros, iOS & Android (incl. 9to5 network)
  [
    { id: 'win-central', name: 'Windows Central', beat: 'windows', url: 'https://www.windowscentral.com/rss' },
    { id: 'win-insider', name: 'Windows Insider Blog', beat: 'windows', url: 'https://blogs.windows.com/windows-insider/feed/' },
    { id: '9to5mac', name: '9to5Mac', beat: 'apple', url: 'https://9to5mac.com/feed/' },
    { id: '9to5google', name: '9to5Google', beat: 'android', url: 'https://9to5google.com/feed/' },
    { id: 'linuxiac', name: 'Linuxiac', beat: 'linux', url: 'https://linuxiac.com/feed/' },
    { id: 'itsfoss', name: "It's FOSS", beat: 'linux', url: 'https://itsfoss.com/rss/' },
    { id: 'apple-newsroom', name: 'Apple Newsroom', beat: 'apple', url: 'https://www.apple.com/newsroom/rss-feed.rss' },
    { id: 'android-police', name: 'Android Police', beat: 'android', url: 'https://www.androidpolice.com/feed/' },
    { id: 'phoronix', name: 'Phoronix', beat: 'linux', url: 'https://www.phoronix.com/rss.php' },
    { id: 'gamingonlinux', name: 'GamingOnLinux', beat: 'linux', url: 'https://www.gamingonlinux.com/article_rss.php' },
    { id: 'ubuntu-blog', name: 'Ubuntu Blog', beat: 'linux', url: 'https://ubuntu.com/blog/feed' },
    { id: 'mint-blog', name: 'Linux Mint Blog', beat: 'linux', url: 'https://blog.linuxmint.com/?feed=rss2' },
    { id: 'fedora-mag', name: 'Fedora Magazine', beat: 'linux', url: 'https://fedoramagazine.org/feed/' },
    { id: 'omgubuntu', name: 'OMG! Ubuntu', beat: 'linux', url: 'https://www.omgubuntu.co.uk/feed' },
    { id: 'cachyos-news', name: 'CachyOS Announcements', beat: 'linux', url: 'https://discuss.cachyos.org/c/announcements/11.rss' },
  ],
  // Shard 3: Tech, AI, Sports (NFL/College/MLB/NHL), AEW/WWE, Creator & Social Platforms
  [
    { id: 'ars', name: 'Ars Technica', beat: 'tech', url: 'https://feeds.arstechnica.com/arstechnica/index' },
    { id: 'verge', name: 'The Verge', beat: 'tech', url: 'https://www.theverge.com/rss/index.xml' },
    { id: 'github-blog', name: 'GitHub Blog', beat: 'tech', url: 'https://github.blog/feed/' },
    { id: 'openai-news', name: 'OpenAI News', beat: 'ai', url: 'https://openai.com/news/rss.xml' },
    { id: 'espn-nfl', name: 'ESPN NFL', beat: 'sports', url: 'https://www.espn.com/espn/rss/nfl/news' },
    { id: 'espn-ncf', name: 'ESPN College Football', beat: 'sports', url: 'https://www.espn.com/espn/rss/ncf/news' },
    { id: 'espn-mlb', name: 'ESPN MLB', beat: 'sports', url: 'https://www.espn.com/espn/rss/mlb/news' },
    { id: 'espn-nhl', name: 'ESPN NHL', beat: 'sports', url: 'https://www.espn.com/espn/rss/nhl/news' },
    { id: 'wrestlinginc', name: 'Wrestling Inc. (AEW/WWE)', beat: 'wrestling', url: 'https://www.wrestlinginc.com/feed/' },
    { id: '411mania', name: '411MANIA Wrestling', beat: 'wrestling', url: 'https://411mania.com/wrestling/feed/' },
    { id: 'fightful', name: 'Fightful', beat: 'wrestling', url: 'https://www.fightful.com/rss.xml' },
    { id: 'tubefilter', name: 'Tubefilter (YouTube/Twitch/Kick/Rumble)', beat: 'creators', url: 'https://www.tubefilter.com/feed/' },
    { id: 'yt-blog', name: 'YouTube Official Blog', beat: 'creators', url: 'https://blog.youtube/rss/' },
    { id: 'bsky-docs', name: 'Bluesky Official Blog', beat: 'social', url: 'https://docs.bsky.app/blog/rss.xml' },
    { id: 'tc-social', name: 'TechCrunch Social', beat: 'social', url: 'https://techcrunch.com/category/social/feed/' },
    { id: 'mastodon-blog', name: 'Mastodon Blog', beat: 'social', url: 'https://blog.joinmastodon.org/index.xml' },
    { id: 'smt-social', name: 'Social Media Today', beat: 'social', url: 'https://www.socialmediatoday.com/feeds/news/' },
  ],
];
