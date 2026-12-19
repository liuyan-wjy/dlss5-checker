import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
function loadTs(relativePath) {
  const filename = path.resolve(relativePath);
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
    },
    fileName: filename,
  }).outputText;
  const testModule = { exports: {} };
  new Function("require", "module", "exports", compiled)(
    (specifier) => {
      if (!specifier.startsWith("@/")) return require(specifier);
      const localPath = specifier.slice(2);
      if (localPath.endsWith(".json")) return require(path.resolve(localPath));
      return loadTs([`${localPath}.ts`, `${localPath}.tsx`].find((file) => fs.existsSync(file)));
    },
    testModule,
    testModule.exports,
  );
  return testModule.exports;
}

const { resolveGeForceNowAffiliateUrl, getGeForceNowLink, linkRel } = loadTs("lib/affiliates.ts");

const officialEn = "https://www.nvidia.com/en-us/geforce-now/memberships/";
const officialFr = "https://www.nvidia.com/fr-fr/geforce-now/memberships/";
const officialDe = "https://www.nvidia.com/de-de/geforce-now/memberships/";
const officialEs = "https://www.nvidia.com/es-es/geforce-now/memberships/";

// Fallback cases (unset, empty, whitespace, invalid or non-HTTPS URLs).
for (const badConfig of [
  undefined,
  "",
  "   \t\n ",
  "not-a-url",
  "javascript:alert(1)",
  "http://click.linksynergy.com/deeplink?murl=",
]) {
  const resolved = resolveGeForceNowAffiliateUrl(badConfig, officialEn);
  assert.deepEqual(resolved, { href: officialEn, isAffiliate: false }, `Bad config must fall back: ${String(badConfig)}`);
}

// Rakuten deeplink prefix preserves publisher IDs with '/' and encodes localized destinations once.
const rakutenPrefix = "https://click.linksynergy.com/deeplink?id=V9/ZxjAiFWQ&mid=47364&murl=";
for (const [locale, expectedOfficial] of [
  ["en", officialEn],
  ["de", officialDe],
  ["fr", officialFr],
  ["es", officialEs],
  ["pt", officialEn],
]) {
  const link = getGeForceNowLink(locale, rakutenPrefix);
  assert.equal(link.isAffiliate, true, `${locale} Rakuten link must be marked affiliate`);
  assert.equal(
    link.href,
    `${rakutenPrefix}${encodeURIComponent(expectedOfficial)}`,
    `${locale} Rakuten link must preserve id=V9/ZxjAiFWQ and encode target once`,
  );
  assert.equal(linkRel(link.isAffiliate), "sponsored noopener noreferrer");
}

// Whitespace trimming, query-key boundary safety, fragment preservation, and static links.
const tableCases = [
  {
    name: "trimmed ?u= prefix",
    input: "  https://partner.example/go?u=  ",
    expectedHref: `https://partner.example/go?u=${encodeURIComponent(officialEn)}`,
  },
  {
    name: "unrelated ?menu= key is not corrupted",
    input: "https://partner.example/go?menu=",
    expectedHref: "https://partner.example/go?menu=",
  },
  {
    name: "fragment #u= is not treated as query param",
    input: "https://partner.example/go#u=",
    expectedHref: "https://partner.example/go#u=",
  },
  {
    name: "empty ?murl= before fragment preserves #ref",
    input: "https://partner.example/go?murl=#ref",
    expectedHref: `https://partner.example/go?murl=${encodeURIComponent(officialEn)}#ref`,
  },
  {
    name: "empty ?murl= before another query param preserves following params",
    input: "https://partner.example/go?murl=&src=dlss5",
    expectedHref: `https://partner.example/go?murl=${encodeURIComponent(officialEn)}&src=dlss5`,
  },
  {
    name: "already-populated static affiliate URL is preserved verbatim",
    input: "https://click.linksynergy.com/deeplink?id=V9/ZxjAiFWQ&mid=47364&murl=https%3A%2F%2Fnvidia.com%2Ffixed",
    expectedHref: "https://click.linksynergy.com/deeplink?id=V9/ZxjAiFWQ&mid=47364&murl=https%3A%2F%2Fnvidia.com%2Ffixed",
  },
];

for (const tc of tableCases) {
  const res = resolveGeForceNowAffiliateUrl(tc.input, officialEn);
  assert.equal(res.isAffiliate, true, `${tc.name}: expected isAffiliate=true`);
  assert.equal(res.href, tc.expectedHref, `${tc.name}: unexpected href`);
}

// Non-affiliate fallback rel must not be sponsored (pass "" explicitly so tests remain deterministic
// even when NEXT_PUBLIC_GEFORCE_NOW_AFF_URL is set in CI / Cloudflare Pages).
const unconfigured = getGeForceNowLink("fr", "");
assert.equal(unconfigured.href, officialFr);
assert.equal(unconfigured.isAffiliate, false);
assert.equal(linkRel(unconfigured.isAffiliate), "noopener noreferrer");

console.log(`Affiliate regression tests passed (${tableCases.length + 11} cases).`);
