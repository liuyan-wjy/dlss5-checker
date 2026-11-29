// Reports AI-assistant and search-engine crawler fetches to pvuv.ai so we can see
// which pages ChatGPT, Perplexity, Claude and search bots read. It never delays or
// fails the response, and does nothing until PVUV_SITE and PVUV_INGEST_TOKEN are set
// as Cloudflare Pages environment variables (the token is ingest-only; never commit it).

interface CrawlerEnv {
  PVUV_SITE?: string;
  PVUV_INGEST_TOKEN?: string;
}

interface MiddlewareContext {
  request: Request;
  env: CrawlerEnv;
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}

const CRAWLERS =
  /chatgpt-user|oai-searchbot|gptbot|perplexity-user|perplexitybot|claude-user|claude-searchbot|claudebot|bingbot|googlebot|google-extended|applebot|applebot-extended|duckduckbot|duckassistbot|yandexbot|meta-externalagent|bytespider/i;
const ASSET = /\.(?!(?:html?|txt|xml|md)$)[a-z0-9]{1,8}$/i;
// Next.js static export writes an RSC payload `.txt` next to every page
// (`/privacy.txt`, `/foo/__next.*.txt`). Only these `.txt` files are real pages.
const TEXT_PAGES = new Set(["/robots.txt", "/llms.txt", "/ads.txt"]);

function isRscPayload(request: Request, url: URL): boolean {
  if (url.searchParams.has("_rsc") || request.headers.get("rsc") === "1") return true;
  return url.pathname.endsWith(".txt") && !TEXT_PAGES.has(url.pathname);
}

export const onRequest = async (ctx: MiddlewareContext): Promise<Response> => {
  const response = await ctx.next();
  const { request, env } = ctx;
  const ua = request.headers.get("user-agent") ?? "";
  const url = new URL(request.url);
  const path = url.pathname;
  if (
    env.PVUV_SITE &&
    env.PVUV_INGEST_TOKEN &&
    (request.method === "GET" || request.method === "HEAD") &&
    CRAWLERS.test(ua) &&
    !path.startsWith("/api/") &&
    !path.startsWith("/_") &&
    !isRscPayload(request, url) &&
    !ASSET.test(path)
  ) {
    ctx.waitUntil(
      fetch(`https://api.pvuv.ai/v1/sites/${env.PVUV_SITE}/crawler_hits`, {
        method: "POST",
        headers: { authorization: `Bearer ${env.PVUV_INGEST_TOKEN}`, "content-type": "application/json" },
        body: JSON.stringify({
          hits: [{ ua, path, ip: request.headers.get("cf-connecting-ip"), status: response.status, ts: Date.now() }],
        }),
        signal: AbortSignal.timeout(3000),
      }).catch(() => {}),
    );
  }
  return response;
};
