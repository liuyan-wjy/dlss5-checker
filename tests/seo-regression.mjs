import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const appOutput = "out";

const vercelConfig = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
assert.equal(
  vercelConfig.git?.deploymentEnabled,
  false,
  "Vercel Git deployments must stay disabled during the Cloudflare migration",
);

const newRoutes = [
  "dlss-5-download",
  "dlss-5-amd",
  "dlss-5-mods",
  "pt/como-ativar-dlss-5",
  "pt/dlss-5-amd",
  "dlss-4-5-ray-reconstruction",
  "games/nba-2k27-dlss-5",
  "de/dlss-5-grafikkarten",
  "de/dlss-5-spiele",
  "de/dlss-5-aktivieren",
  "de/dlss-5-amd",
  "de/dlss-5-ps5",
  "de/dlss-5-release",
  "ko/dlss-5-supported-cards",
  "fr/dlss-5-cartes-compatibles",
  "fr/comment-activer-dlss-5",
  "fr/dlss-5-ps5",
  "es/dlss-5-tarjetas-graficas",
  "games/hogwarts-legacy-dlss-5",
  "games/where-winds-meet-dlss-5",
  "games/cyberpunk-2077-dlss-5",
  "dlss-5-comparison",
  "mfg-unlocker",
  "games/war-thunder-dlss-5",
  "dlss-5-mobile",
  "dlss-5-rtx-50-series",
  "dlss-5-price",
  "dlss-5-rtx-30-series",
  "dlss-5-ps5",
];

const compatibilityRoutes = [
  "dlss-supported-cards",
  "dlss-4-5-supported-cards",
  "pt/dlss-4-5-quais-placas",
];

const refreshedRoutes = [
  "pt", "about", "contact", "editorial-policy", "dlss-5-release-date", "dlss-5-evidence-tracker",
  "dlss-5-supported-cards", "dlss-5-rtx-40-series", "dlss-5-system-requirements",
  "dlss-5-games", "dlss-5-neural-rendering", "dlss-5-unreal-engine", "dlss-5-vs-dlss-4-5",
  "pt/dlss-5-confirmado", "pt/dlss-5-quais-placas", "pt/dlss-5-requisitos",
  "pt/dlss-5-jogos", "pt/dlss-5-vs-dlss-4-5",
  "dlss-4-5-games", "dlss-4-5-dynamic-mfg-6x", "dlss-4-5-dynamic-mfg-settings",
  "dlss-frame-generation-vs-multi-frame-generation", "guides",
];

// Thin, templated, or off-topic pages removed to improve site-level content quality.
const removedRoutes = {
  "gpu/rtx-4070": "/dlss-5-rtx-40-series",
  "gpu/rtx-4080": "/dlss-5-rtx-40-series",
  "gpu/rtx-5090": "/dlss-5-supported-cards",
  "gpu/rtx-3070": "/dlss-5-rtx-30-series",
  "gpu/rtx-3060": "/dlss-5-rtx-30-series",
  "pt/gpu/rtx-4070": "/pt/dlss-5-quais-placas",
  "pt/gpu/rtx-4080": "/pt/dlss-5-quais-placas",
  "pt/gpu/rtx-4090": "/pt/dlss-5-quais-placas",
  "pt/gpu/rtx-3060": "/pt/dlss-5-quais-placas",
  "pt/gpu/gtx-1060": "/pt/dlss-5-quais-placas",
  "games/resident-evil-requiem-dlss-5": "/dlss-5-games",
  "games/starfield-dlss-5": "/dlss-5-games",
  "games/assassins-creed-shadows-dlss-5": "/dlss-5-games",
};

function routePath(route) {
  return route === "index"
    ? path.join(appOutput, "index.html")
    : path.join(appOutput, `${route}.html`);
}

function readRoute(route) {
  return fs.readFileSync(routePath(route), "utf8");
}

function readGeneratedHtml(directory = appOutput) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory()
      ? readGeneratedHtml(entryPath)
      : entry.name.endsWith(".html")
        ? fs.readFileSync(entryPath, "utf8")
        : [];
  });
}

function metadataValue(html, pattern, label) {
  const match = html.match(pattern);
  assert.ok(match, `Missing ${label}`);
  return match[1];
}

function decodeHtml(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (_, entity) => {
    if (entity[0] !== "#") return named[entity.toLowerCase()];
    return String.fromCodePoint(entity[1].toLowerCase() === "x"
      ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
  });
}

function visibleText(html) {
  return decodeHtml(html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ").trim();
}

function mainWords(html) {
  const main = html.match(/<main(?:\s[^>]*)?>([\s\S]*?)<\/main>/);
  assert.ok(main, "Content page must have a main landmark");
  return visibleText(main[1]).split(/\s+/).length;
}

const comparePage = readRoute("dlss-supported-cards");
const compareSection = comparePage.match(/<section id="gpu-compare"[\s\S]*?<\/section>/)?.[0];
assert.ok(compareSection, "The existing supported-cards page must include the comparison tool");
assert.match(compareSection, /<h2[^>]*>Compare two GPUs<\/h2>/);
assert.ok(comparePage.indexOf(compareSection) < comparePage.indexOf(">Frequently asked questions</h2>"), "Comparison precedes the FAQ");
assert.match(compareSection, /id="compare-from"/);
assert.match(compareSection, /id="compare-to"/);
assert.ok(visibleText(compareSection).includes("Feature support only. This does not predict frame rates; see published tests on the system requirements page."));
assert.match(compareSection, /href="\/dlss-5-system-requirements#benchmarks"/);
// With no ?from=&to= the page ships a useful default comparison instead of an empty state.
const compareText = visibleText(compareSection);
assert.ok(compareText.includes("RTX 3060 → RTX 5070"), "Default comparison must be rendered in the static HTML");
assert.ok(compareText.includes("4 added · 0 lost"), "Default comparison must summarize gained and lost features");
assert.ok(compareText.includes("+ DLSS 5 Neural Rendering"), "Default comparison must list gained features");
for (const label of ["RTX 4070 → RTX 5070", "RTX 4090 → RTX 5090", "RX 7900 XTX → RTX 5080"]) {
  assert.ok(compareText.includes(label), `Quick comparison "${label}" must be offered`);
}
assert.match(compareSection, /aria-label="Swap current and target GPU"/);
// The supported-cards guide answers model, version, laptop, frame-generation and mode questions,
// and every "On this page" link lands on a section.
for (const id of ["matrix", "gpu-compare", "dlss-versions", "popular-cards", "laptops", "frame-generation-rtx-20-30", "dlss-modes", "faq"]) {
  assert.match(comparePage, new RegExp(`id="${id}"`), `Supported-cards guide must include #${id}`);
  assert.match(comparePage, new RegExp(`href="#${id}"`), `On-this-page navigation must link #${id}`);
}
for (const id of ["rtx-2060", "rtx-3050", "rtx-3080", "rtx-4050-laptop", "gtx"]) {
  assert.match(comparePage, new RegExp(`<li[^>]*id="${id}"`), `Popular-card answer #${id} must stay linkable`);
}
assert.ok(visibleText(comparePage).includes("1707×960"), "DLSS mode table must list 1440p Quality resolution");
// Two text-based infographics: the feature ladder and the rendered-area illustration.
assert.match(comparePage, /<figure[^>]*aria-labelledby="ladder-caption"/, "Feature ladder figure must stay on the page");
assert.match(comparePage, /role="img" aria-label="Rendered area for each DLSS mode[^"]*25%/, "Rendered-area figure needs a text alternative");
assert.doesNotMatch(visibleText(comparePage), /Why the DLSS version number can be misleading/, "Merged section must not return as a duplicate");
assert.ok((comparePage.match(/<dl class="grid grid-cols-\[minmax\(0,1fr\)_auto\]/g) || []).length >= 5, "Matrix must have stacked mobile cards");

assert.equal((compareSection.match(/<optgroup /g) || []).length, 2 * new Set(JSON.parse(fs.readFileSync("data/gpu-data.json", "utf8")).gpus.map((gpu) => gpu.series)).size,
  "Both selectors must group GPUs by series");
assert.equal(metadataValue(comparePage, /<title>([^<]+)<\/title>/, "comparison page title"), "DLSS Supported Cards: RTX 20, 30, 40 &amp; 50 Guide");
assert.equal(metadataValue(comparePage, /<meta name="description" content="([^"]+)"/, "comparison page description"), "See which NVIDIA cards support DLSS Super Resolution, Neural Rendering, Ray Reconstruction, Frame Generation, MFG, Dynamic MFG, and DLAA by GPU generation.");
assert.equal(metadataValue(comparePage, /<h1[^>]*>([^<]+)<\/h1>/, "comparison page H1"), "DLSS Supported Cards: RTX 20, 30, 40, and 50 Series Compared");

function checkFaq(html, route, required = true) {
  const text = visibleText(html);
  let faqCount = 0;
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const parsed = JSON.parse(match[1]);
    const entries = Array.isArray(parsed) ? parsed : [parsed, ...(parsed["@graph"] ?? [])];
    for (const schema of entries.filter((entry) => entry["@type"] === "FAQPage")) {
      faqCount++;
      assert.ok(schema.mainEntity.length > 0, `${route} FAQ must not be empty`);
      for (const question of schema.mainEntity) {
        assert.ok(text.includes(visibleText(question.name)), `${route} FAQ question must be visible: ${question.name}`);
        assert.ok(text.includes(visibleText(question.acceptedAnswer.text)), `${route} FAQ answer must match the visible answer: ${question.name}`);
      }
    }
  }
  assert.ok(!required || faqCount > 0, `${route} FAQ schema is required`);
}

assert.ok(fs.existsSync(appOutput), "Static export output directory out/ is required");
assert.ok(fs.existsSync(path.join(appOutput, "404.html")), "Static export must include a real 404 page");
assert.ok(fs.existsSync(path.join(appOutput, "robots.txt")), "Static export must include robots.txt");
assert.ok(fs.existsSync(path.join(appOutput, "sitemap.xml")), "Static export must include sitemap.xml");

const robots = fs.readFileSync(path.join(appOutput, "robots.txt"), "utf8");
assert.match(robots, /User-Agent: \*/);
assert.match(robots, /Allow: \//);
assert.match(robots, /Disallow: \/cdn-cgi\//);
assert.match(robots, /Sitemap: https:\/\/www\.dlss5\.net\/sitemap\.xml/);
const headers = fs.readFileSync(path.join(appOutput, "_headers"), "utf8");
assert.match(headers, /^\/sitemap\.xml\r?\n\s+X-Robots-Tag:\s*noindex/m, "Sitemap must carry X-Robots-Tag: noindex via Cloudflare _headers");

const notFoundHtml = fs.readFileSync(path.join(appOutput, "404.html"), "utf8");
assert.match(notFoundHtml, /<html[^>]*lang="en"/);
assert.match(notFoundHtml, /name="robots" content="noindex/);
assert.match(notFoundHtml, /href="\/"/);
assert.match(notFoundHtml, /href="\/pt"/);
assert.doesNotMatch(notFoundHtml, /rel="canonical"/);
assert.match(notFoundHtml, /<meta name="pvuv:404" content="1"\s*\/?>/, "404 page must expose pvuv:404 marker");
assert.match(visibleText(notFoundHtml), /404|not found|could not be found/i, "Static export must not fall back unknown paths to the homepage");

const homepage = readRoute("index");
const llms = fs.readFileSync(path.join(appOutput, "llms.txt"), "utf8");
assert.match(llms, /NBA 2K27/);
assert.match(llms, /September 3, 2026/);
assert.match(llms, /confirmed, planned, unsupported, and none/);
assert.match(llms, /RTX 40.*planned.*no public date/);
assert.match(llms, /dlss-5-3d-guided-neural-rendering\//);
assert.doesNotMatch(llms, /announced for Fall 2026|Fall 2026 launch-window|currently unknown until final|expected support|unlikely support/);
assert.equal(
  metadataValue(homepage, /<meta property="og:url" content="([^"]+)"/, "homepage og:url"),
  "https://www.dlss5.net",
);
assert.match(
  homepage,
  /<meta name="google-adsense-account" content="ca-pub-5442184426795655"/,
  "Homepage must retain AdSense ownership verification",
);
assert.doesNotMatch(homepage, /googletagmanager\.com\/gtag\/js/);
assert.match(homepage, /plausible-ly-005\.pages\.dev\/js\/pa-VclqONE0bFW-1okXx2CnS\.js/);
assert.match(homepage, /plausible\.init/);
assert.match(visibleText(homepage), /NBA 2K27/);
assert.match(visibleText(homepage), /available now|live now|now available/i);
assert.match(homepage, /href="\/dlss-5-supported-cards"/);
assert.match(visibleText(homepage), /Showing \d+ GPUs/);
assert.match(visibleText(homepage), /NVIDIA GeForce RTX 5060 Ti/);
assert.match(visibleText(readRoute("dlss-5-supported-cards")), /NVIDIA GeForce RTX 5060 Ti/);
assert.doesNotMatch(visibleText(readRoute("about")), /We have not performed independent per-GPU DLSS performance tests/);
const evidenceTracker = visibleText(readRoute("dlss-5-evidence-tracker"));
assert.match(evidenceTracker, /370 FPS/);
assert.match(evidenceTracker, /one-frame-in, one-frame-out/);
assert.doesNotMatch(visibleText(homepage), /Use FSR 4 instead|AMD users should look at FSR 4/);
assert.doesNotMatch(visibleText(readRoute("pt")), /Use FSR 4 como alternativa/);
assert.doesNotMatch(visibleText(readRoute("guides")), /future DLSS 5 neural rendering layer/);
assert.doesNotMatch(visibleText(readRoute("pt/dlss-5-quais-placas")), /mudar a matriz de suporte antes do lançamento/);
assert.doesNotMatch(visibleText(readRoute("dlss-5-supported-cards")), /no-DLSS unsupported|unsupported, and unsupported/);
checkFaq(homepage, "homepage");

const generatedPages = readGeneratedHtml();
const generatedHtml = generatedPages.join("\n");
for (const html of generatedPages) {
  const canonical = html.match(/<link rel="canonical" href="https:\/\/www\.dlss5\.net([^\"]*)"/);
  if (!canonical || /<title>404:/.test(html)) continue;
  const route = canonical[1];
  const language = /^\/pt(?:\/|$)/.test(route)
    ? "pt-BR"
    : /^\/de(?:\/|$)/.test(route)
      ? "de"
      : /^\/ko(?:\/|$)/.test(route)
        ? "ko"
        : /^\/fr(?:\/|$)/.test(route)
          ? "fr"
          : /^\/es(?:\/|$)/.test(route)
            ? "es"
            : "en";
  assert.match(html, new RegExp(`<html[^>]*lang="${language}"`), `${route || "/"} must declare its language in the exported HTML`);
  if (language === "pt-BR") {
    assert.match(html, /aria-label="Navegação principal"/);
    assert.match(html, /href="\/pt\/como-ativar-dlss-5"/);
  }
}
for (const [english, portuguese] of [
  ["dlss-5-download", "pt/como-ativar-dlss-5"],
  ["dlss-5-amd", "pt/dlss-5-amd"],
]) {
  for (const route of [english, portuguese]) {
    const html = readRoute(route);
    assert.match(html, new RegExp(`hrefLang="en" href="https://www\\.dlss5\\.net/${english}"`));
    assert.match(html, new RegExp(`hrefLang="pt-BR" href="https://www\\.dlss5\\.net/${portuguese}"`));
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    assert.match(readRoute(route.startsWith("pt/") ? "pt" : "index"), new RegExp(`href="/${route}"`));
  }
}
assert.doesNotMatch(generatedHtml, /DLSS 5 Checker Editorial Team/);
assert.doesNotMatch(generatedHtml, /support \[at\] dlss5\.net/);
assert.doesNotMatch(
  generatedHtml,
  /(?:last checked|updated|checked) (?:may|june)(?: \d{1,2},)? 2026|última (?:verificação em|checagem:) \d{1,2} de (?:maio|junho) de 2026/i,
);

const privacy = readRoute("privacy");
for (const html of generatedPages) {
  assert.doesNotMatch(html, /adsbygoogle\.js|googlesyndication\.com/, "Exported pages must not load AdSense code");
}
assert.match(visibleText(readRoute("about")), /Everything on DLSS 5 Checker is free and has no ads\./);
assert.match(visibleText(privacy), /no ads/);
assert.match(visibleText(privacy), /does not load advertising code/);
assert.match(visibleText(privacy), /do not currently show a consent popup/);
assert.match(visibleText(privacy), /ads\.txt and the AdSense ownership verification/);
assert.doesNotMatch(visibleText(privacy), /shows ads served by Google|Google AdSense uses cookies|may change which ads you see/);
assert.equal(
  metadataValue(privacy, /<meta name="description" content="([^"]+)"/, "privacy description"),
  "Privacy policy for DLSS 5 Checker, covering aggregate analytics, optional Stripe tips, email, and service providers. The site currently shows no ads.",
);
assert.doesNotMatch(privacy, /We use Google Analytics/i);
assert.match(visibleText(privacy), /Cloudflare Web Analytics/);
assert.match(visibleText(privacy), /real.user monitoring|RUM/i);
assert.match(privacy, /https:\/\/developers.cloudflare.com\/web-analytics\//);
assert.doesNotMatch(visibleText(readRoute("about")), /Every data point on this site is sourced|estimated DLSS 4\/4\.5 benchmarks/);

for (const route of ["about", "contact"]) {
  const html = readRoute(route);
  assert.match(html, /mailto:support@dlss5\.net/);
  assert.match(html, /liuyan-wjy/);
}
// The site credits the author by name but does not link to their GitHub profile or repository.
for (const html of generatedPages) {
  assert.doesNotMatch(html, /github\.com\/liuyan-wjy/i, "pages must not link to the author's GitHub");
}

for (const route of [...new Set([...newRoutes, ...refreshedRoutes, ...compatibilityRoutes])]) {
  const html = readRoute(route);
  const language =
    route.startsWith("pt/") || route === "pt"
      ? "pt-BR"
      : route.startsWith("de/")
        ? "de"
        : route.startsWith("ko/")
          ? "ko"
          : route.startsWith("fr/")
            ? "fr"
            : route.startsWith("es/")
              ? "es"
              : "en";
  assert.match(html, new RegExp(`<html[^>]*lang="${language}"`), `${route} exported language`);
  const title = metadataValue(html, /<title>([^<]+)<\/title>/, `${route} title`);
  const canonical = metadataValue(
    html,
    /<link rel="canonical" href="([^"]+)"/,
    `${route} canonical`,
  );
  const openGraphTitle = metadataValue(
    html,
    /<meta property="og:title" content="([^"]+)"/,
    `${route} og:title`,
  );
  const openGraphUrl = metadataValue(
    html,
    /<meta property="og:url" content="([^"]+)"/,
    `${route} og:url`,
  );
  const twitterTitle = metadataValue(
    html,
    /<meta name="twitter:title" content="([^"]+)"/,
    `${route} twitter:title`,
  );

  assert.equal(openGraphTitle, title, `${route} must use its page title for og:title`);
  assert.equal(openGraphUrl, canonical, `${route} must use its canonical URL for og:url`);
  assert.equal(twitterTitle, title, `${route} must use its page title for twitter:title`);
  const description = metadataValue(html, /<meta name="description" content="([^"]+)"/, `${route} description`);
  assert.equal(metadataValue(html, /<meta property="og:description" content="([^"]+)"/, `${route} og:description`), description);
  assert.equal(metadataValue(html, /<meta name="twitter:description" content="([^"]+)"/, `${route} twitter:description`), description);
  assert.equal(canonical, `https://www.dlss5.net/${route}`, `${route} canonical must remain self-referencing`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route} must have one H1`);
  assert.doesNotMatch(html, /Last checked June 22, 2026/);
  checkFaq(html, route, !["about", "contact", "editorial-policy", "guides", "dlss-5-download", "dlss-5-amd", "pt/como-ativar-dlss-5", "pt/dlss-5-amd"].includes(route));
  assert.doesNotMatch(visibleText(html), /DLSS 5 (?:itself )?is (?:scheduled|planned) for Fall 2026|DLSS 5 is still unreleased|Why the exact launch date is still open/i);

  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)[^\"]*"/g)) {
    if (/\.[a-z0-9]+$/i.test(href)) continue;
    const linkedRoute = href.replace(/^\/|\/$/g, "") || "index";
    assert.ok(fs.existsSync(routePath(linkedRoute)), `${route} has a broken internal link: ${href}`);
  }

  if (route.startsWith("games/")) {
    assert.ok(mainWords(html) >= 1500, `${route} must contain at least 1500 visible main-content words`);
    assert.doesNotMatch(visibleText(html), /DLSS 5 (?:itself )?is (?:scheduled|planned) for Fall 2026/i);
  }
}

for (const route of compatibilityRoutes) {
  const html = readRoute(route);
  const title = metadataValue(html, /<title>([^<]+)<\/title>/, `${route} title`);
  const description = metadataValue(
    html,
    /<meta name="description" content="([^"]+)"/,
    `${route} description`,
  );
  const canonical = metadataValue(
    html,
    /<link rel="canonical" href="([^"]+)"/,
    `${route} canonical`,
  );
  const visibleHtml = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ");
  const visibleWords = visibleHtml
    .replace(/<[^>]+>/g, " ")
    .replace(/&[^;]+;/g, " ")
    .trim()
    .split(/\s+/);

  assert.ok(title.length >= 45 && title.length <= 60, `${route} title must remain 45–60 characters`);
  assert.ok(
    description.length >= 140 && description.length <= 160,
    `${route} description must remain 140–160 characters`,
  );
  assert.equal(
    canonical,
    `https://www.dlss5.net/${route}`,
    `${route} must use a self-referencing canonical`,
  );
  assert.equal((visibleHtml.match(/<h1(?:\s|>)/g) || []).length, 1, `${route} must have one H1`);
  assert.match(visibleHtml, /Frequently asked questions|Perguntas frequentes/);
  assert.ok(visibleWords.length >= 1500 && mainWords(html) >= 1500, `${route} must contain at least 1,500 visible main-content words`);
  assert.match(html, /"datePublished":"2026-08-26"/, `${route} must retain its original publication date`);
  assert.doesNotMatch(html, /name="robots" content="noindex/);
}

const dlss45English = readRoute("dlss-4-5-supported-cards");
const dlss45Portuguese = readRoute("pt/dlss-4-5-quais-placas");
assert.match(dlss45English, /hrefLang="pt-BR" href="https:\/\/www\.dlss5\.net\/pt\/dlss-4-5-quais-placas"/);
assert.match(dlss45Portuguese, /hrefLang="en" href="https:\/\/www\.dlss5\.net\/dlss-4-5-supported-cards"/);

const sitemap = fs.readFileSync(path.join(appOutput, "sitemap.xml"), "utf8");
assert.doesNotMatch(sitemap, /<lastmod>/, "Sitemap must not publish deployment time as lastmod");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
for (const url of sitemapUrls) {
  const route = new URL(url).pathname.slice(1) || "index";
  const html = readRoute(route);
  assert.doesNotMatch(html, /name="robots" content="noindex/, `${url} must be indexable`);
  assert.equal(metadataValue(html, /<link rel="canonical" href="([^"]+)"/, `${url} canonical`).replace(/\/$/, ""), url.replace(/\/$/, ""));
}

assert.equal(
  new Set(sitemapUrls).size,
  sitemapUrls.length,
  "Sitemap must not contain duplicate URLs",
);

for (const route of [...compatibilityRoutes, ...newRoutes]) {
  assert.ok(
    sitemapUrls.includes(`https://www.dlss5.net/${route}`),
    `${route} must be present in the sitemap`,
  );
}

// German cluster: cards guide + games tracker + setup guide + AMD guide.
const germanRoute = "de/dlss-5-grafikkarten";
const germanHtml = readRoute(germanRoute);
assert.deepEqual(
  fs.readdirSync(path.join(appOutput, "de"), { recursive: true }).filter((file) => file.endsWith(".html")).sort(),
  ["dlss-5-aktivieren.html", "dlss-5-amd.html", "dlss-5-grafikkarten.html", "dlss-5-ps5.html", "dlss-5-release.html", "dlss-5-spiele.html"],
);
assert.deepEqual(
  fs.readdirSync(path.join(appOutput, "fr"), { recursive: true }).filter((file) => file.endsWith(".html")).sort(),
  ["comment-activer-dlss-5.html", "dlss-5-cartes-compatibles.html", "dlss-5-ps5.html"],
);
assert.equal(decodeHtml(metadataValue(germanHtml, /<title>([^<]+)<\/title>/, "German title")), "DLSS 5: Welche Grafikkarten werden unterstützt? [2026]");
assert.equal(decodeHtml(metadataValue(germanHtml, /<meta name="description" content="([^"]+)"/, "German description")), "Welche Grafikkarten unterstützen DLSS 5? RTX 50 und RTX Spark sind bestätigt, RTX 40 ist geplant. Status und Unterschiede zu DLSS 4.5 im Überblick.");
assert.equal(visibleText(metadataValue(germanHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/, "German H1")), "Welche Grafikkarten unterstützen DLSS 5?");
assert.match(germanHtml, /aria-label="Hauptnavigation"/);
assert.match(germanHtml, /<meta property="og:locale" content="de_DE"/);
assert.match(germanHtml, /"inLanguage":"de"/);
assert.match(germanHtml, /<time dateTime="2026-12-26">/);
const germanProse = metadataValue(germanHtml, /<article\b[^>]*id="ratgeber"[^>]*>([\s\S]*?)<\/article>/, "authored German article");
const germanAuthoredText = [...germanProse.matchAll(/<(h[1-3]|p)\b([^>]*)>([\s\S]*?)<\/\1>/g)]
  .filter(([, tag, attributes]) => tag !== "p" || !/\btext-sm\b/.test(attributes))
  .map(([, , , content]) => visibleText(content)).join(" ");
const germanWordCount = germanAuthoredText.split(/\s+/).length;
assert.ok(germanWordCount >= 800, `German authored headings and prose must have >=800 words excluding GPU rows, navigation and source notes (got ${germanWordCount})`);
assert.doesNotMatch(germanProse, /data-gpu-id=/, "GPU rows must not inflate unique editorial word count");
for (const [language, target] of [
  ["en", "dlss-5-supported-cards"],
  ["pt-BR", "pt/dlss-5-quais-placas"],
  ["de", germanRoute],
  ["ko", "ko/dlss-5-supported-cards"],
  ["fr", "fr/dlss-5-cartes-compatibles"],
  ["es", "es/dlss-5-tarjetas-graficas"],
  ["x-default", "dlss-5-supported-cards"],
]) {
  for (const route of [
    "dlss-5-supported-cards",
    "pt/dlss-5-quais-placas",
    germanRoute,
    "ko/dlss-5-supported-cards",
    "fr/dlss-5-cartes-compatibles",
    "es/dlss-5-tarjetas-graficas",
  ]) {
    assert.ok(readRoute(route).includes(`hrefLang="${language}" href="https://www.dlss5.net/${target}"`), `${route} must reciprocate ${language} hreflang`);
    if (route !== target && language !== "x-default") {
      assert.ok(readRoute(route).includes(`href="/${target}"`), `${route} must visibly link its ${language} counterpart`);
    }
  }
}
const germanGpuData = JSON.parse(fs.readFileSync("data/gpu-data.json", "utf8")).gpus;
assert.equal((germanHtml.match(/data-gpu-id=/g) || []).length, germanGpuData.length, "German guide must render each GPU once");
for (const status of ["confirmed", "planned", "unsupported", "none"]) {
  const section = metadataValue(germanHtml, new RegExp(`<section\\b[^>]*id="status-${status}"[^>]*>([\\s\\S]*?)<\\/section>`), `German ${status} section`);
  assert.deepEqual([...section.matchAll(/data-gpu-id="([^"]+)"/g)].map((match) => match[1]), germanGpuData.filter((gpu) => gpu.dlss5_support === status).map((gpu) => gpu.id));
  for (const gpu of germanGpuData.filter((gpu) => gpu.dlss5_support === status)) {
    const item = metadataValue(section, new RegExp(`<li\\b[^>]*data-gpu-id="${gpu.id}"[^>]*>([\\s\\S]*?)<\\/li>`), `German GPU ${gpu.id}`);
    assert.ok(visibleText(item).includes(gpu.name), `${gpu.id} must retain its model name`);
  }
}
for (const [id, memory] of [
  ["rtx-5060-ti", "8GB / 16GB"],
  ["rtx-4060-ti", "8GB / 16GB"],
  ["rtx-5070-laptop", "8GB oder 12GB"],
  ["rtx-spark", "Gemeinsamer Speicher mit der CPU"],
]) {
  const item = metadataValue(germanHtml, new RegExp(`<li\\b[^>]*data-gpu-id="${id}"[^>]*>([\\s\\S]*?)<\\/li>`), `German memory for ${id}`);
  assert.ok(visibleText(item).includes(memory), `${id} must preserve its memory variants`);
}
for (const source of [
  "https://www.nvidia.com/de-de/geforce/technologies/dlss/",
  "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  "https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/",
]) {
  assert.ok(germanHtml.includes(`href="${source}"`), `German guide must cite ${source}`);
}
assert.match(germanHtml, /href="https:\/\/(?:www\.nvidia\.com\/en-us\/geforce\/news\/rtx-spark-dlss-reflex-ray-tracing-games\/|developer\.nvidia\.com\/blog\/nvidia-rtx-spark-powers-neural-rendering-and-ai-characters-in-games\/?)/);
assert.doesNotMatch(germanHtml, /href="[^"]*(?:\.dll|huggingface\.co|\/releases\/)/i);

const modsHtml = readRoute("dlss-5-mods");
assert.equal(metadataValue(modsHtml, /<title>([^<]+)<\/title>/, "mods title"), "DLSS 5 Swapper, Manager &amp; Mods on RTX 40/30 and AMD: Risks");
assert.equal(metadataValue(modsHtml, /<meta name="description" content="([^"]+)"/, "mods description"), "What DLSS 5 Swapper, DLSS 5 Manager and OptiScaler forks are, why they run Neural Rendering outside RTX 50, what NVIDIA supports, and the ban and malware risks.");
assert.equal(visibleText(metadataValue(modsHtml, /<h1[^>]*>([\s\S]*?)<\/h1>/, "mods H1")), "DLSS 5 mods: what they are and what they risk");
const modsWords = mainWords(modsHtml);
assert.ok(modsWords >= 1500 && modsWords <= 2200, `Mods guide must contain 1,500–2,200 main-content words (got ${modsWords})`);
const modsSections = new Map([...modsHtml.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map((match) => [match[1], match[2]]));
for (const id of ["quick-answer", "comparison", "tools", "risks", "principles", "alternatives", "faq"]) {
  assert.ok(modsSections.has(id), `Mods guide must include ${id}`);
  assert.match(modsSections.get(id), /<h2\b/);
  assert.match(modsSections.get(id), /<h3\b/, `${id} must have an H3 subsection`);
}
const riskWords = visibleText(modsSections.get("risks")).split(/\s+/).length;
assert.ok(riskWords / modsWords >= 0.3, `Mods risks must cover at least 30% of the main content (${riskWords}/${modsWords})`);
for (const id of ["tool-swapper", "tool-optiscaler", "tool-manager", "tool-desktop", "tool-open"]) {
  const tool = metadataValue(modsSections.get("tools"), new RegExp(`<article\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)<\\/article>`), id);
  assert.match(tool, /<h3\b/);
  assert.match(tool, /href="https:\/\/(?:www\.)?(?:tweaktown\.com|pcgamer\.com|pcgameshardware\.de|techradar\.com|thefpsreview\.com|pcguide\.com|techspot\.com|digitalcitizen\.life)\//, `${id} must cite a news source`);
  assert.doesNotMatch(tool, /href="https:\/\/(?:www\.)?(?:github\.com|huggingface\.co)\//, `${id} must not link to project downloads`);
}
for (const [, value] of modsHtml.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const url = decodeURIComponent(decodeHtml(value));
  assert.doesNotMatch(url, /github\.com\/[^?#]*\/releases(?:[/?#]|$)|(?:huggingface\.co|hf\.co)(?:[/:?#]|$)|\.dll(?:[/?#]|$)/i, `Mods guide must not link to binaries, releases, or model weights: ${url}`);
  assert.doesNotMatch(url, /(?:drive\.google\.com|dropbox\.com|mega\.nz|mediafire\.com|onedrive\.live\.com|1drv\.ms|pan\.baidu\.com|lanzou\w*\.com|gofile\.io|pixeldrain\.com)(?:[/:?#]|$)/i, `Mods guide must not link to file-sharing downloads: ${url}`);
}
assert.doesNotMatch(modsHtml, /<a\b[^>]*\bdownload(?:[\s=>])/i, "Mods guide must not offer download controls");
const modsFaqs = [...modsHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap((match) => {
    const schema = JSON.parse(match[1]);
    return Array.isArray(schema) ? schema : [schema, ...(schema["@graph"] ?? [])];
  }).filter((schema) => schema["@type"] === "FAQPage");
assert.equal(modsFaqs.length, 1, "Mods guide must have one FAQPage schema");
assert.ok(modsFaqs[0].mainEntity.length >= 4 && modsFaqs[0].mainEntity.length <= 6, "Mods guide must have 4–6 FAQs");
assert.match(modsHtml, /<time dateTime="2026-12-22">December 22, 2026<\/time>/);
assert.match(modsHtml, /"@type":"Article"/, "Mods guide must include Article JSON-LD");
assert.match(modsHtml, /"@type":"BreadcrumbList"/, "Mods guide must include BreadcrumbList JSON-LD");
assert.match(visibleText(modsHtml), /Sources, review status, and related pages/);
const modsSitemapEntry = metadataValue(sitemap, /<url>\s*(<loc>https:\/\/www\.dlss5\.net\/dlss-5-mods<\/loc>[\s\S]*?)<\/url>/, "mods sitemap entry");
assert.match(modsSitemapEntry, /<changefreq>weekly<\/changefreq>/);
assert.match(modsSitemapEntry, /<priority>0\.8<\/priority>/);
const corePages = llms.split("## Core Pages")[1]?.split(/\n## /)[0] ?? "";
assert.match(corePages, /https:\/\/www\.dlss5\.net\/dlss-5-mods\)/);
const setupGroup = [...readRoute("guides").matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)].find((match) => /<h2[^>]*>Set up DLSS 5<\/h2>/.test(match[1]));
assert.ok(setupGroup, "Guides must retain the Set up DLSS 5 group");
assert.match(setupGroup[1], /href="\/dlss-5-mods"/);
for (const route of ["dlss-5-rtx-40-series", "dlss-5-amd"]) {
  assert.match(readRoute(route), /<main\b[^>]*>[\s\S]*href="\/dlss-5-mods"[\s\S]*<\/main>/, `${route} must link to the mods guide in its body`);
}
for (const id of ["rtx-3060", "rtx-3070", "rtx-4060", "rtx-4070", "rtx-4090"]) {
  const card = metadataValue(readRoute("dlss-5-supported-cards"), new RegExp(`<div\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)<\\/div>`), `popular card ${id}`);
  assert.match(card, /href="\/dlss-5-mods"/, `${id} must link to the mods guide`);
}

const nbaHtml = readRoute("games/nba-2k27-dlss-5");
const nbaText = visibleText(nbaHtml);
const nbaWithoutJsonLd = nbaHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
assert.throws(() => checkFaq(nbaWithoutJsonLd, "games/nba-2k27-dlss-5"), /FAQ schema is required/);
assert.doesNotThrow(() => checkFaq(nbaWithoutJsonLd, "optional FAQ page", false));
assert.match(nbaHtml, /href="#how-to-enable"/, "NBA guide must link directly to setup steps");
assert.match(nbaHtml, /id="how-to-enable"/, "NBA setup link must have a target");
assert.doesNotMatch(nbaText, /check the boring things|does not invent frame-rate numbers|lower visual ambition|clean support path/i);
for (const pattern of [/616\.64/, /Video Settings/, /DLSS Neural Rendering/, /F9/, /RTX 50/, /RTX 40/, /GeForce NOW/, /Super Resolution/, /Frame Generation/]) {
  assert.match(nbaText, pattern, `NBA 2K27 guide is missing ${pattern}`);
}
assert.match(nbaText, /planned|plans to|plan to/i);
assert.match(nbaText, /no (?:official |public |announced |confirmed )*(?:release |availability |support )?date|date (?:has not|is not|remains)/i);
assert.doesNotMatch(nbaHtml, /hrefLang=/, "NBA guide must not advertise nonexistent translations");
assert.doesNotMatch(nbaHtml, /name="robots" content="noindex/, "NBA guide must be indexable");
for (const route of ["dlss-5-games", "guides"]) {
  assert.match(readRoute(route), /href="\/games\/nba-2k27-dlss-5"/, `${route} must link to the NBA guide`);
}
const hogwartsHtml = readRoute("games/hogwarts-legacy-dlss-5");
const hogwartsText = visibleText(hogwartsHtml);
assert.doesNotMatch(hogwartsHtml, /\[LAUNCH DAY:/, "Hogwarts guide must not ship launch placeholders");
for (const pattern of [/621\.14/, /Display Settings/, /Upscale Type/, /Neural Rendering/, /Shift\+Alt\+B/, /RTX 50/, /RTX Spark/, /RTX 40/, /GeForce NOW/, /DSOGaming/]) {
  assert.match(hogwartsText, pattern, `Hogwarts Legacy guide is missing ${pattern}`);
}
assert.match(hogwartsHtml, /<figure\b/, "Hogwarts guide must include the published FPS chart");
assert.match(hogwartsHtml, /og:image" content="https:\/\/www\.dlss5\.net\/og\/hogwarts-legacy-dlss-5\.png"/);
assert.ok(fs.existsSync(path.join(appOutput, "og", "hogwarts-legacy-dlss-5.png")));
for (const route of ["dlss-5-games", "guides", "index", "pt/dlss-5-jogos", "de/dlss-5-grafikkarten"]) {
  assert.match(readRoute(route), /href="\/games\/hogwarts-legacy-dlss-5"/, `${route} must link to the Hogwarts guide`);
}
assert.match(fs.readFileSync(path.join(appOutput, "sitemap.xml"), "utf8"), /\/games\/hogwarts-legacy-dlss-5</);
const gamesHtml = readRoute("dlss-5-games");
assert.match(gamesHtml, /id="live-now"/, "games tracker must show the live-games overview");
assert.match(gamesHtml, /"@type":"ItemList"/, "games tracker must list live games in structured data");
for (const game of ["NBA 2K27", "Hogwarts Legacy", "War Thunder", "Where Winds Meet"]) {
  assert.ok(gamesHtml.includes(`"name":"${game}"`), `live games list must include ${game}`);
}
assert.match(visibleText(gamesHtml), /War Thunder \(since November 12\)/);
assert.match(visibleText(gamesHtml), /GeForce NOW Ultimate \(confirmed November 26, 2026\)/, "games tracker must confirm War Thunder on GeForce NOW Ultimate");
assert.match(visibleText(gamesHtml), /Settings → Graphics → Display → Neural Rendering/, "games tracker must list War Thunder official menu path");
assert.match(visibleText(gamesHtml), /2\.61\.0\.42/, "games tracker must reference War Thunder patch 2.61.0.42");
assert.match(visibleText(gamesHtml), /December 22, 2026/, "games tracker must reflect December 22 review date");
assert.ok(gamesHtml.includes("https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/"), "games tracker must cite NVIDIA Nov 26 GFN Thursday post");
assert.ok(gamesHtml.includes("https://warthunder.com/en/game/changelog/current/1915"), "games tracker must cite War Thunder Eagle's Shadow changelog");
assert.ok(gamesHtml.includes("https://warthunder.com/en/game/changelog/current/1924"), "games tracker must cite War Thunder patch 2.61.0.42 changelog");
// Model searches and other languages get a direct path from the homepage.
const homeHtml = readRoute("index");
for (const anchor of ["rtx-3060", "rtx-4070", "rtx-4090", "rtx-5070"]) {
  assert.ok(homeHtml.includes(`href="/dlss-5-supported-cards#${anchor}"`), `home must link the ${anchor} quick answer`);
}
for (const [lang, href] of [["pt-BR", "/pt/dlss-5-quais-placas"], ["es", "/es/dlss-5-tarjetas-graficas"], ["de", "/de/dlss-5-grafikkarten"], ["fr", "/fr/dlss-5-cartes-compatibles"], ["ko", "/ko/dlss-5-supported-cards"]]) {
  assert.ok(homeHtml.includes(`hrefLang="${lang}"`) && homeHtml.includes(`href="${href}"`), `home must link the ${lang} page`);
}
assert.ok(homeHtml.includes('href="/dlss-5-rtx-40-series#rtx-4090"'), "GPU table must link RTX 40 models to their anchors");
assert.ok(homeHtml.includes('href="/dlss-5-rtx-30-series#rtx-3060"'), "GPU table must link RTX 30 models to their anchors");
assert.match(readRoute("dlss-5-rtx-40-series"), /<tr[^>]*id="rtx-4090"/, "RTX 40 page must expose per-model anchors");
assert.match(homeHtml, /data-site="kBJvJmHJ"/, "pvuv.ai snippet must load on every page");
const pvuvStubIndex = homeHtml.indexOf("window.pvuv=window.pvuv||function()");
const pvuvScriptIndex = homeHtml.indexOf('src="https://www.pvuv.ai/f.js"');
assert.ok(
  pvuvStubIndex !== -1 && pvuvScriptIndex !== -1 && pvuvStubIndex < pvuvScriptIndex,
  "pvuv.ai queue stub must precede f.js in <head>",
);
const rtx40Text = visibleText(readRoute("dlss-5-rtx-40-series"));
assert.match(rtx40Text, /planned|plans to|plan to/i);
assert.match(rtx40Text, /not available|not yet available|not live|no (?:release |availability |support )?date|not currently/i);
for (const route of ["dlss-4-5-dynamic-mfg-settings", "dlss-4-5-dynamic-mfg-6x"]) {
  const text = visibleText(readRoute(route));
  assert.match(text, /616\.64/);
  assert.match(text, /2\.14/);
}

const redirects = fs.readFileSync(path.join(appOutput, "_redirects"), "utf8");
assert.doesNotMatch(redirects, /^\/de\/dlss-5-grafikkarten\s/m, "Only the restored German route must lose its 301");
const redirectLines = redirects.split(/\r?\n/).filter((line) => line && !line.startsWith("#"));
assert.deepEqual(redirectLines, [
  ...Object.entries(removedRoutes).map(([route, target]) => `/${route} ${target} 301`),
  "/dlss5-games /dlss-5-games 301",
  "/gpu/rtx-2060 /dlss-5-rtx-30-series 301",
  "/dlss-5-release-and-setup-guide /dlss-5-download 301",
  "/pricing /dlss-5-price 301",
], "Every other existing redirect must remain intact");
const redirectSources = new Set();
for (const line of redirectLines) {
  const [source, target, status] = line.split(/\s+/);
  assert.equal(status, "301", `${line} must use 301`);
  redirectSources.add(source);
  assert.ok(!fs.existsSync(routePath(source.slice(1))), `${source} redirect source must not collide with exported page`);
  assert.ok(fs.existsSync(routePath(target.slice(1))), `${source} redirect target ${target} must exist`);
}
for (const line of redirectLines) {
  const [, target] = line.split(/\s+/);
  assert.ok(!redirectSources.has(target), `Redirect target ${target} must not chain to another redirect`);
}
for (const [route, target] of Object.entries(removedRoutes)) {
  assert.ok(!fs.existsSync(routePath(route)), `${route} must not be exported`);
  assert.match(redirects, new RegExp(`^/${route} ${target} 301$`, "m"), `${route} must 301 to ${target}`);
  assert.ok(fs.existsSync(routePath(target.slice(1))), `${route} redirect target must exist`);
}
assert.doesNotMatch(generatedHtml, /href="\/(?:pt\/)?ai-pc\//, "Off-topic RTX Spark pages must not be linked");
const noindexPages = generatedPages.filter((html) => /name="robots" content="noindex/.test(html));
assert.ok(
  noindexPages.every((html) => /<title>Page not found/.test(html)),
  "Only not-found pages may be noindex; thin pages should be improved or removed instead",
);

// Every indexable page carries the shared 1200x630 preview image in its language.
for (const [route, html] of generatedPages.map((html, i) => [i, html])) {
  if (/<title>Page not found/.test(html)) continue;
  const imageLanguage = /<html[^>]*lang="pt-BR"/.test(html)
    ? "pt"
    : /<html[^>]*lang="de"/.test(html)
      ? "de"
      : /<html[^>]*lang="ko"/.test(html)
        ? "ko"
        : /<html[^>]*lang="fr"/.test(html)
          ? "fr"
          : /<html[^>]*lang="es"/.test(html)
            ? "es"
            : "en";
  const pageImages = ["og/hogwarts-legacy-dlss-5.png", "og/where-winds-meet-dlss-5.png", "og/cyberpunk-2077-dlss-5.png", "og/dlss-5-comparison.png", "og/mfg-unlocker.png", "og/war-thunder-dlss-5.png", "og/dlss-5-mobile.png"];
  assert.ok(
    html.includes(`<meta property="og:image" content="https://www.dlss5.net/og/dlss5-checker-${imageLanguage}.png"`) ||
      (imageLanguage === "en" && pageImages.some((image) => html.includes(`<meta property="og:image" content="https://www.dlss5.net/${image}"`))),
    `page ${route} must have a social preview image in its language`,
  );
  assert.match(html, /<meta name="googlebot" content="max-image-preview:large"/, `page ${route} must allow large image previews`);
}
for (const [route, lang] of [["index", "en"], ["dlss-5-games", "en"], ["games/nba-2k27-dlss-5", "en"], ["pt", "pt"], ["pt/dlss-5-jogos", "pt"]]) {
  assert.match(readRoute(route), new RegExp(`og:image" content="https://www\\.dlss5\\.net/og/dlss5-checker-${lang}\\.png"`), `${route} must use the ${lang} preview image`);
}
assert.ok(fs.existsSync(path.join(appOutput, "og", "dlss5-checker-en.png")));
assert.ok(fs.existsSync(path.join(appOutput, "og", "dlss5-checker-pt.png")));
const germanImage = fs.readFileSync(path.join(appOutput, "og", "dlss5-checker-de.png"));
assert.equal(germanImage.subarray(1, 4).toString(), "PNG");
assert.equal(germanImage.readUInt32BE(16), 1200);
assert.equal(germanImage.readUInt32BE(20), 630);
assert.match(germanHtml, /<meta property="og:image:width" content="1200"/);
assert.match(germanHtml, /<meta property="og:image:height" content="630"/);
assert.match(germanHtml, /<meta property="og:image:alt" content="DLSS 5 Checker: RTX 50 und RTX Spark unterstützt/);

// Optional tip link: footer on every page, explained on About, disclosed in Privacy.
const supportUrl = "https://buy.stripe.com/eVq8wR6HPbc14THdJt2Ji00";
for (const html of generatedPages) {
  if (/<title>Page not found/.test(html)) continue;
  assert.ok(html.includes(`href="${supportUrl}"`), "Every page footer must link to the tip jar");
}
assert.match(visibleText(readRoute("about")), /buy me a coffee/i);
assert.match(visibleText(readRoute("privacy")), /Optional Tips Through Stripe/);
assert.match(readRoute("privacy"), /https:\/\/stripe\.com\/privacy/);
assert.doesNotMatch(generatedHtml, /js\.stripe\.com/, "No Stripe script should load on the site");

// The system requirements benchmark table renders every row of data/benchmarks.json.
const requirementsHtml = readRoute("dlss-5-system-requirements");
const requirementsText = visibleText(requirementsHtml);
for (const row of JSON.parse(fs.readFileSync("data/benchmarks.json", "utf8")).benchmarks) {
  assert.ok(requirementsText.includes(row.result), `System requirements must show benchmark ${row.id}`);
  assert.ok(requirementsHtml.includes(`href="${row.url}"`), `System requirements must link the source of ${row.id}`);
}
assert.doesNotMatch(requirementsText, /192 to 76|192 FPS/, "The unverified 192 to 76 FPS figure must not return");

// November 2026 content expansion: RTX 30/20 page, consoles and devices page, deeper setup/AMD/release-date answers.
const sitemapXml = fs.readFileSync(path.join(appOutput, "sitemap.xml"), "utf8");
for (const route of ["dlss-5-rtx-30-series", "dlss-5-ps5"]) {
  const html = readRoute(route);
  assert.ok(mainWords(html) >= 1200, `${route} must contain at least 1200 visible main-content words`);
  assert.match(sitemapXml, new RegExp(`<loc>https://www\\.dlss5\\.net/${route}</loc>`), `${route} must be in the sitemap`);
  assert.match(readRoute("guides"), new RegExp(`href="/${route}"`), `guides must link to ${route}`);
  assert.match(llms, new RegExp(`https://www\\.dlss5\\.net/${route}\\)`), `llms.txt must list ${route}`);
  assert.match(html, /aria-label="Play video: /, `${route} must include the click-to-load video`);
  assert.doesNotMatch(html, /<iframe/, `${route} must not load YouTube before the reader presses play`);
}
const rtx30Html = readRoute("dlss-5-rtx-30-series");
const rtx30Text = visibleText(rtx30Html);
for (const pattern of [/RTX 3060/, /RTX 3090/, /RTX 2060/, /GeForce NOW Ultimate/, /Ray Reconstruction/, /FSR frame generation/, /no plan|announced no plan|not announced any plan/i]) {
  assert.match(rtx30Text, pattern, `RTX 30 page is missing ${pattern}`);
}
assert.match(rtx30Html, /<figure[^>]*aria-labelledby="ladder-30-caption"/, "RTX 30 page needs the feature-ladder infographic");
assert.match(rtx30Html, /href="\/dlss-5-mods"/);
assert.match(readRoute("dlss-5-rtx-40-series"), /href="\/dlss-5-rtx-30-series"/);
const rtx3060Card = metadataValue(readRoute("dlss-5-supported-cards"), /<div\b[^>]*id="rtx-3060"[^>]*>([\s\S]*?)<\/div>/, "rtx-3060 card");
assert.match(rtx3060Card, /href="\/dlss-5-rtx-30-series"/, "RTX 3060 quick answer must link to the RTX 30 guide");
const ps5Text = visibleText(readRoute("dlss-5-ps5"));
for (const pattern of [/PS5 Pro/, /PSSR/, /Switch 2/, /Steam Deck/, /APK/, /emulat/, /25 Mbps/]) {
  assert.match(ps5Text, pattern, `PS5 page is missing ${pattern}`);
}
const downloadHtml = readRoute("dlss-5-download");
const downloadText = visibleText(downloadHtml);
for (const id of ["game-settings", "troubleshooting", "other-devices"]) {
  assert.match(downloadHtml, new RegExp(`id="${id}"`), `download page must include #${id}`);
}
for (const pattern of [/Shift\+Alt\+B/, /F9/, /War Thunder/, /621\.24/, /greyed out/i, /APK/]) {
  assert.match(downloadText, pattern, `download page is missing ${pattern}`);
}
assert.match(downloadHtml, /"@type":"HowTo"/, "download page must describe its setup steps as HowTo");
checkFaq(downloadHtml, "dlss-5-download");
assert.equal(metadataValue(downloadHtml, /<title>([^<]+)<\/title>/, "download title"), "DLSS 5 Download &amp; Setup: Drivers, Games and GPU Requirements");
assert.equal(metadataValue(downloadHtml, /<h1[^>]*>([^<]+)<\/h1>/, "download H1"), "How to download and enable DLSS 5");
const amdHtml = readRoute("dlss-5-amd");
assert.match(visibleText(amdHtml), /DLSS 5 vs FSR 4 and FSR Redstone/);
assert.match(visibleText(amdHtml), /RX 9070/);
checkFaq(amdHtml, "dlss-5-amd");
assert.match(visibleText(readRoute("dlss-5-mods")), /What is DLSS 5 Swapper\?[\s\S]*What is DLSS 5 Manager\?/);
assert.equal(metadataValue(amdHtml, /<title>([^<]+)<\/title>/, "AMD title"), "DLSS 5 on AMD: Official Support, Cloud Access and Mod Status");
assert.equal(metadataValue(amdHtml, /<h1[^>]*>([^<]+)<\/h1>/, "AMD H1"), "Can you use DLSS 5 on AMD?");
const releaseHtml = readRoute("dlss-5-release-date");
assert.match(releaseHtml, /id="by-game"/);
assert.match(releaseHtml, /id="by-gpu"/);
assert.match(visibleText(releaseHtml), /Where Winds Meet November 23, 2026 Live/);
assert.equal(metadataValue(releaseHtml, /<title>([^<]+)<\/title>/, "release title"), "DLSS 5 Release Date: Out Now on RTX 50 — Dates by Game &amp; GPU");
assert.match(visibleText(readRoute("privacy")), /youtube-nocookie\.com/);


// Portuguese pages carry the RTX 30 and console conclusions without new routes.
const ptCardsHtml = readRoute("pt/dlss-5-quais-placas");
const ptCardsText = visibleText(ptCardsHtml);
assert.match(ptCardsHtml, /id="rtx-30"/, "PT cards page must answer RTX 30 owners");
for (const pattern of [/RTX 3060 suporta DLSS 5\?/, /RTX 3080 ou RTX 3090/, /GeForce NOW Ultimate/, /FSR/]) {
  assert.match(ptCardsText, pattern, `PT cards page is missing ${pattern}`);
}
checkFaq(ptCardsHtml, "pt/dlss-5-quais-placas");
assert.equal(metadataValue(ptCardsHtml, /<title>([^<]+)<\/title>/, "PT cards title"), "DLSS 5: Quais Placas Suportam? Lista por GPU [2026]");
const ptSetupHtml = readRoute("pt/como-ativar-dlss-5");
const ptSetupText = visibleText(ptSetupHtml);
for (const id of ["jogos", "problemas", "console-celular"]) {
  assert.match(ptSetupHtml, new RegExp(`id="${id}"`), `PT setup page must include #${id}`);
}
for (const pattern of [/Shift\+Alt\+B/, /War Thunder/, /621\.24/, /APK/, /PS5 Pro/, /PSSR/, /Switch 2/, /Ver no YouTube/]) {
  assert.match(ptSetupText, pattern, `PT setup page is missing ${pattern}`);
}
assert.match(ptSetupHtml, /aria-label="Reproduzir vídeo: /, "PT setup page must include localized click-to-load video");
checkFaq(ptSetupHtml, "pt/como-ativar-dlss-5");
assert.doesNotMatch(ptSetupHtml, /<iframe/, "PT setup page must not load YouTube before play");
assert.equal(metadataValue(ptSetupHtml, /<h1[^>]*>([^<]+)<\/h1>/, "PT setup H1"), "Como baixar e ativar o DLSS 5");

// November 24 expansion: Where Winds Meet guide, DLSS 5 for All mods coverage, DE cluster, KO & FR pilots, alerts & retailer card.
const wwmHtml = readRoute("games/where-winds-meet-dlss-5");
const wwmText = visibleText(wwmHtml);
for (const pattern of [/621\.24/, /November 23, 2026/, /RTX 50/, /RTX Spark/, /RTX 40/, /Everstone Studio/, /Where Winds Meet/]) {
  assert.match(wwmText, pattern, `Where Winds Meet guide is missing ${pattern}`);
}
assert.match(wwmHtml, /aria-label="Play video: Where Winds Meet \| NVIDIA DLSS 5 Reveal"/);
assert.doesNotMatch(wwmHtml, /<iframe/, "Where Winds Meet guide must not load YouTube before play");
assert.match(wwmHtml, /og:image" content="https:\/\/www\.dlss5\.net\/og\/where-winds-meet-dlss-5\.png"/);
for (const route of ["dlss-5-games", "guides", "index", "dlss-5-download", "dlss-5-release-date"]) {
  assert.match(readRoute(route), /href="\/games\/where-winds-meet-dlss-5"/, `${route} must link to the Where Winds Meet guide`);
}
assert.match(visibleText(readRoute("dlss-5-mods")), /What is DLSS 5 for All \(dlss5forall\)\?/);

for (const [pngName, expectedW, expectedH] of [
  ["where-winds-meet-dlss-5.png", 1200, 630],
  ["dlss5-checker-ko.png", 1200, 630],
  ["dlss5-checker-fr.png", 1200, 630],
  ["dlss5-checker-es.png", 1200, 630],
]) {
  const buf = fs.readFileSync(path.join(appOutput, "og", pngName));
  assert.equal(buf.subarray(1, 4).toString(), "PNG", `${pngName} must be a PNG`);
  assert.equal(buf.readUInt32BE(16), expectedW, `${pngName} width`);
  assert.equal(buf.readUInt32BE(20), expectedH, `${pngName} height`);
}

for (const [route, locale, navAria] of [
  ["de/dlss-5-spiele", "de_DE", "Hauptnavigation"],
  ["de/dlss-5-aktivieren", "de_DE", "Hauptnavigation"],
  ["de/dlss-5-amd", "de_DE", "Hauptnavigation"],
  ["de/dlss-5-ps5", "de_DE", "Hauptnavigation"],
  ["de/dlss-5-release", "de_DE", "Hauptnavigation"],
  ["ko/dlss-5-supported-cards", "ko_KR", "주요 메뉴"],
  ["fr/dlss-5-cartes-compatibles", "fr_FR", "Navigation principale"],
  ["fr/comment-activer-dlss-5", "fr_FR", "Navigation principale"],
  ["fr/dlss-5-ps5", "fr_FR", "Navigation principale"],
  ["es/dlss-5-tarjetas-graficas", "es_ES", "Navegación principal"],
]) {
  const html = readRoute(route);
  assert.match(html, new RegExp(`<meta property="og:locale" content="${locale}"`), `${route} og:locale`);
  assert.match(html, new RegExp(`aria-label="${navAria}"`), `${route} nav aria-label`);
  assert.doesNotMatch(html, /<iframe/, `${route} must not preload YouTube iframes`);
  checkFaq(html, route);
}
for (const route of ["ko/dlss-5-supported-cards", "fr/dlss-5-cartes-compatibles", "es/dlss-5-tarjetas-graficas"]) {
  const html = readRoute(route);
  assert.equal((html.match(/data-gpu-id=/g) || []).length, germanGpuData.length, `${route} must render all GPUs once`);
}
for (const [enRoute, ptRoute, deRoute] of [
  ["dlss-5-games", "pt/dlss-5-jogos", "de/dlss-5-spiele"],
  ["dlss-5-download", "pt/como-ativar-dlss-5", "de/dlss-5-aktivieren"],
  ["dlss-5-amd", "pt/dlss-5-amd", "de/dlss-5-amd"],
]) {
  for (const route of [enRoute, ptRoute, deRoute]) {
    const html = readRoute(route);
    assert.ok(html.includes(`hrefLang="en" href="https://www.dlss5.net/${enRoute}"`), `${route} en hreflang`);
    assert.ok(html.includes(`hrefLang="pt-BR" href="https://www.dlss5.net/${ptRoute}"`), `${route} pt-BR hreflang`);
    assert.ok(html.includes(`hrefLang="de" href="https://www.dlss5.net/${deRoute}"`), `${route} de hreflang`);
  }
}
assert.match(readRoute("dlss-5-rtx-40-series"), /placeholder="you@example\.com"/, "RTX 40 page must render the alert form");
assert.match(readRoute("dlss-5-games"), /placeholder="you@example\.com"/, "Games page must render the alert form");
assert.match(compareSection, /Check RTX 5070 on Amazon/, "GPU comparer must render upgrade retailer options");

const esHtml = readRoute("es/dlss-5-tarjetas-graficas");
const esDesc = decodeHtml(metadataValue(esHtml, /<meta name="description" content="([^"]+)"/, "Spanish description"));
assert.ok(esDesc.length >= 120 && esDesc.length <= 160, `Spanish description must stay 120-160 chars (got ${esDesc.length})`);
assert.match(esHtml, /"@type":"BreadcrumbList"/, "Spanish page must include BreadcrumbList JSON-LD");
assert.match(esHtml, /Ver RTX 5070 en Amazon/, "Spanish page must render upgrade retailer options");
assert.match(esHtml, /placeholder="tu@ejemplo\.com"/, "Spanish page must render the localized alert form");

// Stage 1 conversion cards rollout: high-traffic EN pages, game guides, and PT cluster.
for (const route of ["dlss-5-games", "dlss-5-download", "dlss-5-amd", "dlss-5-mods", "games/hogwarts-legacy-dlss-5", "games/where-winds-meet-dlss-5", "games/nba-2k27-dlss-5"]) {
  assert.match(readRoute(route), /Check RTX 5070 on Amazon/, `${route} must render upgrade retailer options`);
}
assert.match(readRoute("dlss-5-download"), /href="\/dlss-5-mods#tool-forall"/, "Download guide must link to DLSS 5 for All mod risks");
assert.match(readRoute("dlss-5-mods"), /id="tool-forall"[\s\S]*id="tool-swapper"/, "Mods guide must place DLSS 5 for All first in tools");
for (const route of ["pt", "pt/dlss-5-quais-placas"]) {
  const ptHtml = readRoute(route);
  assert.match(ptHtml, /Ver RTX 5070 na Amazon/, `${route} must render Portuguese upgrade retailer options`);
  assert.match(ptHtml, /placeholder="voce@exemplo\.com"/, `${route} must render the Portuguese alert form`);
  assert.match(visibleText(ptHtml), /Where Winds Meet/, `${route} must name Where Winds Meet as live`);
}
const ptCardsPilotHtml = readRoute("pt/dlss-5-quais-placas");
assert.match(ptCardsPilotHtml, /Ver notebooks gamer RTX 50 na Lenovo Brasil/, "PT cards guide must render Lenovo Brasil option");
if (process.env.NEXT_PUBLIC_LENOVO_BR_AFF_URL) {
  const escapedAffHref = process.env.NEXT_PUBLIC_LENOVO_BR_AFF_URL
    .replace(/&/g, "&amp;")
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(
    ptCardsPilotHtml,
    new RegExp(`href="${escapedAffHref}"[^>]*rel="sponsored noopener noreferrer"`),
    "PT cards guide must render sponsored Lenovo Brasil affiliate link when NEXT_PUBLIC_LENOVO_BR_AFF_URL is set",
  );
} else {
  assert.match(
    ptCardsPilotHtml,
    /href="https:\/\/www\.lenovo\.com\/br\/pt\/gaming\/"[^>]*rel="noopener noreferrer"/,
    "PT cards guide must fall back to clean Lenovo Brasil URL when NEXT_PUBLIC_LENOVO_BR_AFF_URL is unset",
  );
}
assert.doesNotMatch(readRoute("pt"), /Lenovo Brasil/, "PT home must stay unchanged during Lenovo Brasil pilot");

// Official press comparison sliders (Option B): verify slider semantics, attribution, and <=200 KB WebP budget.
for (const [route, expectedPrefix, expectedCopyright] of [
  [
    "games/hogwarts-legacy-dlss-5",
    "/images/comparisons/hogwarts-legacy/",
    "Warner Bros. Games / Avalanche Software",
  ],
  [
    "games/where-winds-meet-dlss-5",
    "/images/comparisons/where-winds-meet/",
    "Everstone Studio / NetEase Games",
  ],
]) {
  const html = readRoute(route);
  const text = visibleText(html);
  assert.match(html, /id="visual-comparisons"/, `${route} must render the visual comparisons section`);
  assert.ok((html.match(/role="slider"/g) || []).length >= 2, `${route} must render 2 comparison sliders`);
  assert.match(html, /aria-valuenow="50"/, `${route} slider must initialize at 50%`);
  assert.ok(text.includes(expectedCopyright), `${route} must credit ${expectedCopyright}`);
  assert.ok(text.includes("NVIDIA, GeForce, and RTX are trademarks of NVIDIA Corporation."), `${route} must include NVIDIA trademark notice`);
  const comparisonImgs = [...html.matchAll(/src="(\/images\/comparisons\/[^"]+\.webp)"/g)].map((m) => m[1]);
  assert.equal(comparisonImgs.length, 4, `${route} must reference 4 comparison WebP files (2 pairs)`);
  let totalBytes = 0;
  for (const imgPath of comparisonImgs) {
    assert.ok(imgPath.startsWith(expectedPrefix), `${route} unexpected comparison image ${imgPath}`);
    const outFile = path.join(appOutput, imgPath.slice(1));
    assert.ok(fs.existsSync(outFile), `${route} missing exported image ${imgPath}`);
    const size = fs.statSync(outFile).size;
    assert.ok(size <= 200_000, `${imgPath} exceeds 200 KB budget (${size} bytes)`);
    totalBytes += size;
  }
  assert.ok(totalBytes <= 800_000, `${route} total comparison images exceed 800 KB (${totalBytes} bytes)`);
}

// RTX 50 Series DLSS 5 buyer guide: verify Answer-First content, structured data, retailer links, and inbound links.
const rtx50Html = readRoute("dlss-5-rtx-50-series");
assert.match(rtx50Html, /"@type":"BreadcrumbList"/, "RTX 50 page must include BreadcrumbList JSON-LD");
assert.match(rtx50Html, /"@type":"Article"/, "RTX 50 page must include Article JSON-LD");
assert.match(rtx50Html, /"mainEntityOfPage"/, "RTX 50 Article schema must include mainEntityOfPage");
assert.match(rtx50Html, /aria-labelledby="vram-tiers-caption"/, "RTX 50 page must render the VRAM tiers visual figure");
assert.match(rtx50Html, /Open the DLSS 5 GPU Checker/, "RTX 50 page must include interactive homepage tool CTA");
assert.match(rtx50Html, /Check RTX 5060 on Amazon[\s\S]*Check RTX 5060 Ti on Amazon[\s\S]*Check RTX 5070 on Amazon[\s\S]*Check RTX 5070 Ti on Amazon/, "RTX 50 desktop retailer buttons must stay ordered by tier");
assert.match(rtx50Html, /Check RTX 5060 Laptop GPU on Amazon[\s\S]*Check RTX 5070 Laptop GPU on Amazon/, "RTX 50 laptop retailer buttons must render in the laptop section");
assert.match(visibleText(rtx50Html), /66 FPS/, "RTX 50 page must include sourced GameGPU RTX 5070 benchmark");
for (const sourceRoute of ["dlss-5-supported-cards", "dlss-5-system-requirements", "dlss-5-rtx-40-series", "dlss-5-rtx-30-series", "guides"]) {
  assert.match(
    readRoute(sourceRoute),
    /href="\/dlss-5-rtx-50-series"/,
    `${sourceRoute} must link to /dlss-5-rtx-50-series`,
  );
}

// German AMD guide: verify structured data, Amazon.de retailer links, and 3 inbound DE links.
const deAmdHtml = readRoute("de/dlss-5-amd");
assert.match(deAmdHtml, /"@type":"BreadcrumbList"/, "DE AMD page must include BreadcrumbList JSON-LD");
assert.match(deAmdHtml, /"@type":"Article"/, "DE AMD page must include Article JSON-LD");
assert.match(deAmdHtml, /"mainEntityOfPage"/, "DE AMD Article schema must include mainEntityOfPage");
assert.match(deAmdHtml, /RTX 5060 Ti bei Amazon\.de ansehen[\s\S]*RTX 5070 bei Amazon\.de ansehen/, "DE AMD page must render ordered Amazon.de upgrade links");
assert.match(deAmdHtml, /GeForce NOW Ultimate-Tarife ansehen/, "DE AMD page must render German GeForce NOW Ultimate link");
for (const sourceRoute of ["de/dlss-5-grafikkarten", "de/dlss-5-spiele", "de/dlss-5-aktivieren"]) {
  assert.match(
    readRoute(sourceRoute),
    /href="\/de\/dlss-5-amd"/,
    `${sourceRoute} must link to /de/dlss-5-amd`,
  );
}

// German PS5/consoles guide + P0 monetization cards rollout.
const dePs5Html = readRoute("de/dlss-5-ps5");
assert.match(dePs5Html, /"@type":"BreadcrumbList"/, "DE PS5 page must include BreadcrumbList JSON-LD");
assert.match(dePs5Html, /"@type":"Article"/, "DE PS5 page must include Article JSON-LD");
assert.match(dePs5Html, /"mainEntityOfPage"/, "DE PS5 Article schema must include mainEntityOfPage");
assert.match(dePs5Html, /hrefLang="en" href="https:\/\/www\.dlss5\.net\/dlss-5-ps5"/, "DE PS5 page must reciprocate EN hreflang");
assert.match(dePs5Html, /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-ps5"/, "DE PS5 page must include self DE hreflang");
assert.match(readRoute("dlss-5-ps5"), /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-ps5"/, "EN PS5 page must reciprocate DE hreflang");
assert.match(dePs5Html, /RTX 5060 Ti bei Amazon\.de ansehen[\s\S]*RTX 5070 Laptop GPU bei Amazon\.de ansehen[\s\S]*RTX 5070 bei Amazon\.de ansehen/, "DE PS5 page must render ordered Amazon.de upgrade links");
assert.match(dePs5Html, /GeForce NOW Ultimate-Tarife ansehen/, "DE PS5 page must render German GeForce NOW Ultimate link");
assert.match(dePs5Html, /aria-label="Video abspielen: /, "DE PS5 page must include localized click-to-load video");
for (const sourceRoute of ["de/dlss-5-grafikkarten", "de/dlss-5-spiele", "de/dlss-5-aktivieren", "de/dlss-5-amd"]) {
  assert.match(
    readRoute(sourceRoute),
    /href="\/de\/dlss-5-ps5"/,
    `${sourceRoute} must link to /de/dlss-5-ps5`,
  );
}
const deSetupHtml = readRoute("de/dlss-5-aktivieren");
assert.match(deSetupHtml, /"@type":"Article"/, "DE setup page must include Article JSON-LD");
assert.match(deSetupHtml, /"@type":"BreadcrumbList"/, "DE setup page must include BreadcrumbList JSON-LD");
assert.doesNotMatch(deSetupHtml, /"@type":"HowTo"/, "DE setup page must not emit deprecated HowTo schema");
assert.match(deSetupHtml, /RTX 5060 Ti bei Amazon\.de ansehen[\s\S]*RTX 5070 bei Amazon\.de ansehen/, "DE setup page must render Amazon.de upgrade links");
for (const route of ["dlss-5-ps5", "dlss-5-system-requirements", "dlss-5-release-date"]) {
  assert.match(readRoute(route), /Check RTX 5070 on Amazon/, `${route} must render EN upgrade retailer options`);
}
assert.match(readRoute("pt/como-ativar-dlss-5"), /Ver notebooks gamer RTX 50 na Lenovo Brasil/, "PT setup guide must render Lenovo Brasil option");
assert.match(llms, /https:\/\/www\.dlss5\.net\/de\/dlss-5-ps5\)/, "llms.txt must list /de/dlss-5-ps5");
assert.match(llms, /https:\/\/www\.dlss5\.net\/dlss-5-rtx-50-series\)/, "llms.txt must list /dlss-5-rtx-50-series");
assert.match(llms, /https:\/\/www\.dlss5\.net\/de\/dlss-5-amd\)/, "llms.txt must list /de/dlss-5-amd");

// German release guide (/de/dlss-5-release) + French PS5 guide (/fr/dlss-5-ps5).
const deReleaseHtml = readRoute("de/dlss-5-release");
assert.match(deReleaseHtml, /"@type":"BreadcrumbList"/, "DE release page must include BreadcrumbList JSON-LD");
assert.match(deReleaseHtml, /"@type":"Article"/, "DE release page must include Article JSON-LD");
assert.match(deReleaseHtml, /"mainEntityOfPage"/, "DE release Article schema must include mainEntityOfPage");
assert.match(deReleaseHtml, /hrefLang="en" href="https:\/\/www\.dlss5\.net\/dlss-5-release-date"/, "DE release page must reciprocate EN hreflang");
assert.match(deReleaseHtml, /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-release"/, "DE release page must include self DE hreflang");
assert.match(readRoute("dlss-5-release-date"), /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-release"/, "EN release page must reciprocate DE hreflang");
assert.match(deReleaseHtml, /RTX 5060 Ti bei Amazon\.de ansehen[\s\S]*RTX 5070 Laptop GPU bei Amazon\.de ansehen[\s\S]*RTX 5070 bei Amazon\.de ansehen/, "DE release page must render ordered Amazon.de upgrade links");
assert.match(deReleaseHtml, /GeForce NOW Ultimate-Tarife ansehen/, "DE release page must render German GeForce NOW Ultimate link");
for (const sourceRoute of ["de/dlss-5-grafikkarten", "de/dlss-5-spiele", "de/dlss-5-aktivieren", "de/dlss-5-amd", "de/dlss-5-ps5", "dlss-5-release-date"]) {
  assert.match(
    readRoute(sourceRoute),
    /href="\/de\/dlss-5-release"/,
    `${sourceRoute} must link to /de/dlss-5-release`,
  );
}
assert.match(llms, /https:\/\/www\.dlss5\.net\/de\/dlss-5-release\)/, "llms.txt must list /de/dlss-5-release");

const frPs5Html = readRoute("fr/dlss-5-ps5");
assert.match(frPs5Html, /"@type":"BreadcrumbList"/, "FR PS5 page must include BreadcrumbList JSON-LD");
assert.match(frPs5Html, /"@type":"Article"/, "FR PS5 page must include Article JSON-LD");
assert.match(frPs5Html, /"mainEntityOfPage"/, "FR PS5 Article schema must include mainEntityOfPage");
for (const ps5Route of ["dlss-5-ps5", "de/dlss-5-ps5", "fr/dlss-5-ps5"]) {
  const html = readRoute(ps5Route);
  assert.match(html, /hrefLang="en" href="https:\/\/www\.dlss5\.net\/dlss-5-ps5"/, `${ps5Route} must reciprocate EN PS5 hreflang`);
  assert.match(html, /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-ps5"/, `${ps5Route} must reciprocate DE PS5 hreflang`);
  assert.match(html, /hrefLang="fr" href="https:\/\/www\.dlss5\.net\/fr\/dlss-5-ps5"/, `${ps5Route} must reciprocate FR PS5 hreflang`);
}
assert.match(frPs5Html, /Voir la RTX 5060 Ti sur Amazon\.fr[\s\S]*Voir la RTX 5070 Laptop GPU sur Amazon\.fr[\s\S]*Voir la RTX 5070 sur Amazon\.fr/, "FR PS5 page must render ordered Amazon.fr upgrade links");
assert.match(frPs5Html, /Voir les offres GeForce NOW Ultimate/, "FR PS5 page must render French GeForce NOW Ultimate link");
assert.match(frPs5Html, /aria-label="Lire la vidéo: /, "FR PS5 page must include localized click-to-load video");
for (const sourceRoute of ["fr/dlss-5-cartes-compatibles", "dlss-5-ps5", "de/dlss-5-ps5"]) {
  assert.match(
    readRoute(sourceRoute),
    /href="\/fr\/dlss-5-ps5"/,
    `${sourceRoute} must link to /fr/dlss-5-ps5`,
  );
}
assert.match(llms, /https:\/\/www\.dlss5\.net\/fr\/dlss-5-ps5\)/, "llms.txt must list /fr/dlss-5-ps5");

// DLSS 5 Price & Cost guide (/dlss-5-price) + French Download & Activate guide (/fr/comment-activer-dlss-5).
const priceHtml = readRoute("dlss-5-price");
const priceText = visibleText(priceHtml);
assert.match(priceHtml, /"@type":"BreadcrumbList"/, "Price page must include BreadcrumbList JSON-LD");
assert.match(priceHtml, /"@type":"Article"/, "Price page must include Article JSON-LD");
assert.match(priceHtml, /"mainEntityOfPage"/, "Price Article schema must include mainEntityOfPage");
assert.match(priceHtml, /id="calculator"/, "Price page must render interactive cost calculator");
assert.match(priceHtml, /aria-labelledby="price-ladder-caption"/, "Price page must render VRAM price ladder figure");
assert.match(priceText, /\$19\.99/, "Price page must cite GeForce NOW Ultimate US monthly price");
assert.match(priceText, /\$249[\s\S]*\$299[\s\S]*\$429[\s\S]*\$549/, "Price page must list official RTX 50 MSRP ladder");
assert.doesNotMatch(priceText, /not yet confirmed for DLSS 5 on GeForce NOW/i, "Price page must reflect War Thunder GeForce NOW Ultimate confirmation");
assert.match(priceText, /War Thunder[\s\S]*GeForce NOW Ultimate since Nov 26, 2026[\s\S]*621\.14\+/, "Price page must affirmatively state War Thunder GFN Ultimate date and 621.14+ driver");
assert.ok(priceHtml.includes("https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/"), "Price page must cite NVIDIA Nov 26 GFN Thursday post");
assert.match(priceHtml, /Check RTX 5060 on Amazon[\s\S]*Check RTX 5060 Ti on Amazon[\s\S]*Check RTX 5070 on Amazon/, "Price page must render ordered US retailer links");
assert.doesNotMatch(priceText, /Your current GPU does not run DLSS 5 locally/, "Price page must not assume every visitor owns an unsupported GPU");
assert.match(priceHtml, /href="\/dlss-5-rtx-50-series"/, "Price page must cross-link to RTX 50 guide");
for (const sourceRoute of ["dlss-5-download", "dlss-5-supported-cards", "dlss-5-system-requirements", "guides"]) {
  assert.match(readRoute(sourceRoute), /href="\/dlss-5-price"/, `${sourceRoute} must link to /dlss-5-price`);
}
assert.match(llms, /https:\/\/www\.dlss5\.net\/dlss-5-price\)/, "llms.txt must list /dlss-5-price");

const frSetupHtml = readRoute("fr/comment-activer-dlss-5");
const frSetupText = visibleText(frSetupHtml);
assert.match(frSetupHtml, /"@type":"BreadcrumbList"/, "FR setup page must include BreadcrumbList JSON-LD");
assert.match(frSetupHtml, /"@type":"Article"/, "FR setup page must include Article JSON-LD");
assert.match(frSetupHtml, /"mainEntityOfPage"/, "FR setup Article schema must include mainEntityOfPage");
assert.doesNotMatch(frSetupHtml, /"@type":"HowTo"/, "FR setup page must not emit deprecated HowTo schema");
assert.match(frSetupHtml, /id="assistant"/, "FR setup page must render interactive setup wizard");
assert.match(frSetupHtml, /aria-labelledby="fr-pipeline-caption"/, "FR setup page must render official-vs-fake pipeline SVG");
assert.match(frSetupHtml, /aria-label="Lire la vidéo: /, "FR setup page must include localized click-to-load video");
assert.doesNotMatch(frSetupHtml, /<iframe/, "FR setup page must not preload YouTube iframe");
assert.match(frSetupText, /621\.24 WHQL[\s\S]*Shift\+Alt\+B[\s\S]*F9/, "FR setup page must include exact driver and hotkeys");
assert.match(frSetupText, /0\s*\/\s*4 vérifiés\s*\(\s*0\s*%\s*\)/, "FR setup checklist must start unchecked at 0/4");
assert.doesNotMatch(frSetupText, /Pas encore confirmé/, "FR setup page must reflect War Thunder GeForce NOW Ultimate confirmation");
assert.match(frSetupText, /War Thunder[\s\S]*621\.14 WHQL\+[\s\S]*Settings → Graphics → Display → Neural Rendering[\s\S]*Oui \(GFN Ultimate, 26 nov\.\)/, "FR setup page must affirmatively state War Thunder driver, menu, and GFN confirmation");
assert.ok(frSetupHtml.includes("https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/"), "FR setup page must cite NVIDIA Nov 26 GFN Thursday post");
assert.ok(frSetupHtml.includes("https://warthunder.com/en/game/changelog/current/1915"), "FR setup page must cite War Thunder Eagle's Shadow changelog");
const deSpieleHtml = readRoute("de/dlss-5-spiele");
const deSpieleText = visibleText(deSpieleHtml);
assert.match(deSpieleHtml, /"datePublished":"2026-11-24"/, "DE games page must preserve original datePublished");
assert.match(deSpieleHtml, /"dateModified":"2026-12-26"/, "DE games page must update dateModified independently");
assert.match(deSpieleText, /GeForce NOW Ultimate \(seit 26\. Nov\.\)[\s\S]*Settings → Graphics → Display → Neural Rendering/, "DE games page must affirmatively list War Thunder GFN and menu");
assert.match(deSpieleText, /vier der acht Live-Titel — NBA 2K27, Hogwarts Legacy, War Thunder \(seit 26\. Nov\.\) und Where Winds Meet/, "DE games cloud FAQ must include War Thunder");
const releaseDateHtml = readRoute("dlss-5-release-date");
assert.match(visibleText(releaseDateHtml), /Last checked December 22, 2026/, "Release date page must reflect December 22 review date");
assert.ok(releaseDateHtml.includes("https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/"), "Release date page must cite NVIDIA Nov 26 GFN Thursday post");
const enDownloadText = visibleText(readRoute("dlss-5-download"));
assert.match(enDownloadText, /Settings → Graphics → Display → Neural Rendering[\s\S]*F9[\s\S]*621\.14 WHQL or newer/, "Download page must list War Thunder menu, toggle clarity, and 621.14 driver");
assert.doesNotMatch(frSetupText, /Guide officiel vérifié/, "FR setup badge must clearly state independent guide");
assert.match(frSetupHtml, /Voir la RTX 5060 Ti sur Amazon\.fr[\s\S]*Voir la RTX 5070 Laptop GPU sur Amazon\.fr[\s\S]*Voir la RTX 5070 sur Amazon\.fr/, "FR setup page must render ordered Amazon.fr upgrade links");
assert.match(frSetupHtml, /Voir les offres GeForce NOW Ultimate/, "FR setup page must render French GeForce NOW Ultimate link");
for (const setupRoute of ["dlss-5-download", "pt/como-ativar-dlss-5", "de/dlss-5-aktivieren", "fr/comment-activer-dlss-5"]) {
  const html = readRoute(setupRoute);
  assert.match(html, /hrefLang="en" href="https:\/\/www\.dlss5\.net\/dlss-5-download"/, `${setupRoute} must reciprocate EN setup hreflang`);
  assert.match(html, /hrefLang="pt-BR" href="https:\/\/www\.dlss5\.net\/pt\/como-ativar-dlss-5"/, `${setupRoute} must reciprocate PT setup hreflang`);
  assert.match(html, /hrefLang="de" href="https:\/\/www\.dlss5\.net\/de\/dlss-5-aktivieren"/, `${setupRoute} must reciprocate DE setup hreflang`);
  assert.match(html, /hrefLang="fr" href="https:\/\/www\.dlss5\.net\/fr\/comment-activer-dlss-5"/, `${setupRoute} must reciprocate FR setup hreflang`);
}
for (const sourceRoute of ["fr/dlss-5-cartes-compatibles", "fr/dlss-5-ps5", "dlss-5-download", "de/dlss-5-aktivieren"]) {
  assert.match(readRoute(sourceRoute), /href="\/fr\/comment-activer-dlss-5"/, `${sourceRoute} must link to /fr/comment-activer-dlss-5`);
}
assert.doesNotMatch(frSetupHtml, /href="[^"]*(?:\.dll|huggingface\.co|\/releases\/)/i, "FR setup page must not link to unofficial downloads");
assert.match(llms, /https:\/\/www\.dlss5\.net\/fr\/comment-activer-dlss-5\)/, "llms.txt must list /fr/comment-activer-dlss-5");
assert.ok(llms.includes("https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/"), "llms.txt must cite NVIDIA Nov 26 GFN Thursday post");

// DLSS 5 on/off comparison: four pairs, matching heatmaps, and vertical scrolling kept on touch screens.
const comparisonHtml = readRoute("dlss-5-comparison");
const comparisonText = visibleText(comparisonHtml);
assert.equal((comparisonHtml.match(/role="slider"/g) || []).length, 4, "Comparison page must render four on/off sliders");
assert.doesNotMatch(comparisonHtml, /touch-none/, "Comparison sliders must not block vertical scrolling on phones");
const heatmaps = [...new Set([...comparisonHtml.matchAll(/\/images\/comparisons\/heatmaps\/[a-z-]+\.webp/g)].map((match) => match[0]))];
assert.equal(heatmaps.length, 4, "Comparison page must show one heatmap per scene");
for (const heatmap of heatmaps) {
  const file = path.join(appOutput, heatmap);
  assert.ok(fs.existsSync(file) && fs.statSync(file).size <= 80_000, `${heatmap} must ship and stay under 80 KB`);
}
assert.match(comparisonText, /113[\s\S]*66[\s\S]*98[\s\S]*56/, "Comparison page must show the published FPS cost");
assert.doesNotMatch(comparisonHtml, /<iframe/, "Comparison page must not preload YouTube");
for (const sourceRoute of ["dlss-5-neural-rendering", "dlss-5-vs-dlss-4-5", "guides", "games/hogwarts-legacy-dlss-5", "games/where-winds-meet-dlss-5"]) {
  assert.match(readRoute(sourceRoute), /href="\/dlss-5-comparison"/, `${sourceRoute} must link to /dlss-5-comparison`);
}

// Cyberpunk 2077: the page must say "not official" plainly and never point to mod files.
const cyberpunkHtml = readRoute("games/cyberpunk-2077-dlss-5");
const cyberpunkText = visibleText(cyberpunkHtml);
assert.match(cyberpunkText, /No, not officially\./, "Cyberpunk page must answer the support question first");
assert.match(cyberpunkText, /138[\s\S]*68[\s\S]*111[\s\S]*55[\s\S]*71[\s\S]*45/, "Cyberpunk page must show the published mod tests");
assert.doesNotMatch(cyberpunkHtml, /href="[^"]*(?:\.dll|nexusmods\.com|huggingface\.co|github\.com)/i, "Cyberpunk page must not link to mod files");
for (const sourceRoute of ["dlss-5-games", "dlss-5-mods", "dlss-4-5-ray-reconstruction", "guides"]) {
  assert.match(readRoute(sourceRoute), /href="\/games\/cyberpunk-2077-dlss-5"/, `${sourceRoute} must link to the Cyberpunk page`);
}
// MFG Unlocker: only the project's home page may be linked, and the anti-cheat warning must come before the guide.
const warThunderHtml = readRoute("games/war-thunder-dlss-5");
assert.equal((warThunderHtml.match(/role="slider"/g) || []).length, 2, "War Thunder guide must show two on/off pairs");
assert.match(visibleText(warThunderHtml), /92[\s\S]*60 FPS/, "War Thunder guide must show rendered FPS");
checkFaq(warThunderHtml, "games/war-thunder-dlss-5");
const mobileHtml = readRoute("dlss-5-mobile");
assert.match(visibleText(mobileHtml), /There is no DLSS 5 app for phones, and any DLSS 5 APK is fake/, "mobile page must answer the APK question first");
assert.doesNotMatch(mobileHtml, /href="[^"]*\.apk/, "mobile page must never link an APK");
checkFaq(mobileHtml, "dlss-5-mobile");
for (const [target, sources] of [["games/war-thunder-dlss-5", ["dlss-5-games", "dlss-5-download", "dlss-5-price", "guides"]], ["dlss-5-mobile", ["dlss-5-download", "dlss-5-ps5", "guides", "games/war-thunder-dlss-5"]], ["dlss-5-price", ["dlss-5-rtx-40-series", "dlss-5-rtx-30-series", "dlss-5-rtx-50-series", "dlss-5-amd", "dlss-5-mobile"]]]) {
  for (const source of sources) assert.ok(readRoute(source).includes(`href="/${target}"`), `${source} must link to /${target}`);
}
const mfgUnlockerHtml = readRoute("mfg-unlocker");
const mfgUnlockerText = visibleText(mfgUnlockerHtml);
const mfgUnlockerGithubLinks = [...mfgUnlockerHtml.matchAll(/href="(https?:\/\/(?:[\w-]+\.)*(?:github\.com|githubusercontent\.com)[^"]*)"/g)].map((match) => match[1]);
assert.deepEqual([...new Set(mfgUnlockerGithubLinks)], ["https://github.com/dashdogy/MFG-Unlocker"], "MFG Unlocker page may only link to the project home page");
assert.doesNotMatch(mfgUnlockerHtml, /href="[^"]*(?:\/releases|\.dll|\.zip|nexusmods\.com|huggingface\.co|discord\.)/i, "MFG Unlocker page must not link to downloads");
assert.doesNotMatch(mfgUnlockerText, /nvngx_|version\.dll|winmm\.dll/i, "MFG Unlocker page must not give install steps");
const mfgWarningAt = mfgUnlockerText.indexOf("Do not use it in online games with anti-cheat.");
assert.ok(mfgWarningAt > 0 && mfgWarningAt < mfgUnlockerText.indexOf("What you get on your graphics card"), "MFG Unlocker page must warn about anti-cheat before the guide");
assert.match(mfgUnlockerText, /RTX 4090\s*42\.6\s*45\.8\s*37\.2/, "MFG Unlocker page must show the published latency test");
for (const sourceRoute of ["dlss-5-mods", "dlss-5-rtx-40-series", "dlss-5-rtx-30-series", "dlss-frame-generation-vs-multi-frame-generation", "guides"]) {
  assert.match(readRoute(sourceRoute), /href="\/mfg-unlocker"/, `${sourceRoute} must link to the MFG Unlocker page`);
}
for (const [route, html] of [["dlss-5-comparison", comparisonHtml], ["games/cyberpunk-2077-dlss-5", cyberpunkHtml], ["mfg-unlocker", mfgUnlockerHtml], ["games/war-thunder-dlss-5", warThunderHtml], ["dlss-5-mobile", mobileHtml]]) {
  const title = decodeHtml(metadataValue(html, /<title>([^<]+)<\/title>/, `${route} title`));
  const description = decodeHtml(metadataValue(html, /<meta name="description" content="([^"]+)"/, `${route} description`));
  assert.ok(title.length <= 60, `${route} title must fit in 60 characters (got ${title.length})`);
  assert.ok(description.length >= 120 && description.length <= 160, `${route} description must stay 120-160 characters (got ${description.length})`);
  assert.ok(llms.includes(`https://www.dlss5.net/${route})`), `llms.txt must list /${route}`);
}

// Eight games are live (four on NVIDIA's list, four added by their developers). Pages that list games must name all eight.
for (const route of ["dlss-5-games", "dlss-5-release-date", "dlss-5-download", "dlss-5-evidence-tracker", "de/dlss-5-spiele", "de/dlss-5-release", "pt/dlss-5-jogos", "pt", "fr/dlss-5-cartes-compatibles", "es/dlss-5-tarjetas-graficas"]) {
  const text = visibleText(readRoute(route));
  for (const game of ["NBA 2K27", "Hogwarts Legacy", "War Thunder", "Where Winds Meet", "Metro 2033 Redux", "Metro: Last Light Redux", "Assetto Corsa Rally", "Assetto Corsa EVO"]) {
    assert.ok(text.includes(game), `${route} must name ${game} as a live DLSS 5 game`);
  }
}

// All four live games must appear wherever a page says what DLSS 5 runs in, and new announcements must not read as live.
for (const route of ["dlss-5-system-requirements", "dlss-5-evidence-tracker", "dlss-5-vs-dlss-4-5", "dlss-5-amd", "dlss-5-ps5", "dlss-5-rtx-30-series", "pt/dlss-5-jogos", "pt/dlss-5-requisitos", "pt/dlss-5-confirmado", "pt/dlss-5-vs-dlss-4-5"]) {
  const text = visibleText(readRoute(route));
  for (const game of ["NBA 2K27", "Hogwarts Legacy", "War Thunder", "Where Winds Meet"]) {
    assert.ok(text.includes(game), `${route} must name ${game} as a live DLSS 5 game`);
  }
}
for (const route of ["dlss-5-games", "dlss-5-release-date", "de/dlss-5-spiele", "pt/dlss-5-jogos"]) {
  assert.match(visibleText(readRoute(route)), /Atomic Heart: The CUBE/, `${route} must list the December announcement`);
}
const ptGamesHtml = readRoute("pt/dlss-5-jogos");
assert.equal(decodeHtml(metadataValue(ptGamesHtml, /<title>([^<]+)<\/title>/, "PT games title")), "Jogos com DLSS 5: 4 disponíveis e lista de anunciados");
assert.match(visibleText(ptGamesHtml), /Jogos com DLSS 5: 4 disponíveis e lista de anunciados/, "PT games H1 must match its title");

// The PT explainer targets "o que é dlss 5" and pairs with the EN Neural Rendering explainer.
const ptWhatHtml = readRoute("pt/dlss-5-confirmado");
assert.equal(decodeHtml(metadataValue(ptWhatHtml, /<title>([^<]+)<\/title>/, "PT explainer title")), "O que é DLSS 5? Como funciona, placas e jogos");
assert.equal((ptWhatHtml.match(/role="slider"/g) || []).length, 2, "PT explainer must show two on/off pairs");
assert.equal((ptWhatHtml.match(/<img[^>]+comparisons\/heatmaps\//g) || []).length, 2, "PT explainer must show two heatmaps");
assert.match(visibleText(ptWhatHtml), /Vale a pena ligar o DLSS 5\?/, "PT explainer must include the on or off advice");
assert.doesNotMatch(visibleText(ptWhatHtml), /Source:|DLSS 5 Off|Published third-party/, "PT explainer must not show English component labels");
checkFaq(ptWhatHtml, "pt/dlss-5-confirmado");
for (const html of [ptWhatHtml, readRoute("dlss-5-neural-rendering")]) {
  assert.ok(html.includes('hrefLang="en" href="https://www.dlss5.net/dlss-5-neural-rendering"'), "PT explainer en hreflang");
  assert.ok(html.includes('hrefLang="pt-BR" href="https://www.dlss5.net/pt/dlss-5-confirmado"'), "PT explainer pt-BR hreflang");
}
assert.doesNotMatch(readRoute("dlss-5-evidence-tracker"), /hrefLang="pt-BR"/, "Evidence tracker no longer has a PT counterpart");
await import("./affiliates-regression.mjs");

console.log("SEO regression checks passed.");
