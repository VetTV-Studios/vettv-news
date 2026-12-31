// Standalone Cloudflare Cron Trigger Worker (vettv-news-daily-rebuild)
// Schedule: 0 11 * * * (5:00 AM CST daily)
// Secret binding: DEPLOY_HOOK_URL (Cloudflare Workers Builds Deploy Hook for vettv-news)
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil((async () => {
      const res = await fetch(env.DEPLOY_HOOK_URL, { method: "POST" });
      if (!res.ok) throw new Error(`Deploy hook failed: HTTP ${res.status}`);
      console.log("Triggered vettv-news daily rebuild:", res.status, new Date(event.scheduledTime).toISOString());
    })());
  },
  async fetch() {
    return new Response("vettv-news-daily-rebuild cron worker", { status: 200 });
  },
};
