import type { GPU } from "@/lib/gpu-search";
import { trackAnalyticsEvent } from "@/lib/analytics";

export type RetailerLocale = "en" | "de" | "fr" | "pt" | "ko" | "es";

export interface RetailerLink {
  id: string;
  label: string;
  retailer: string;
  href: string;
  isAffiliate: boolean;
}

const AMAZON_HOSTS: Record<RetailerLocale, { host: string; tag: string | undefined; region: string }> = {
  en: { host: "www.amazon.com", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_US, region: "Amazon" },
  de: { host: "www.amazon.de", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_DE, region: "Amazon.de" },
  fr: { host: "www.amazon.fr", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_FR, region: "Amazon.fr" },
  // Use Amazon.com.br when a dedicated BR store tag is set; otherwise fall back to Amazon.com + US tag so OneLink credits PT/BR clicks.
  pt: process.env.NEXT_PUBLIC_AMAZON_TAG_BR
    ? { host: "www.amazon.com.br", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_BR, region: "Amazon.com.br" }
    : { host: "www.amazon.com", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_US, region: "Amazon" },
  ko: { host: "www.amazon.com", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_US, region: "Amazon" },
  // Use Amazon.es when a dedicated ES store tag is set; otherwise fall back to Amazon.com + US tag so OneLink credits Spain clicks.
  es: process.env.NEXT_PUBLIC_AMAZON_TAG_ES
    ? { host: "www.amazon.es", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_ES, region: "Amazon.es" }
    : { host: "www.amazon.com", tag: process.env.NEXT_PUBLIC_AMAZON_TAG_US, region: "Amazon" },
};

const NEWEGG_AFF_PREFIX = process.env.NEXT_PUBLIC_NEWEGG_AFF_URL;
const GEFORCE_NOW_AFF_URL = process.env.NEXT_PUBLIC_GEFORCE_NOW_AFF_URL;
const LENOVO_BR_AFF_URL = process.env.NEXT_PUBLIC_LENOVO_BR_AFF_URL;

function buildAmazonSearchUrl(query: string, locale: RetailerLocale): { href: string; isAffiliate: boolean; region: string } {
  const cfg = AMAZON_HOSTS[locale] ?? AMAZON_HOSTS.en;
  const url = new URL(`https://${cfg.host}/s`);
  url.searchParams.set("k", query);
  if (cfg.tag) {
    url.searchParams.set("tag", cfg.tag);
  }
  return { href: url.toString(), isAffiliate: Boolean(cfg.tag), region: cfg.region };
}

function buildNeweggSearchUrl(query: string): { href: string; isAffiliate: boolean } {
  const target = `https://www.newegg.com/p/pl?d=${encodeURIComponent(query)}`;
  if (NEWEGG_AFF_PREFIX) {
    return {
      href: `${NEWEGG_AFF_PREFIX}${encodeURIComponent(target)}`,
      isAffiliate: true,
    };
  }
  return { href: target, isAffiliate: false };
}

export function getGpuSearchQuery(gpu: Pick<GPU, "id" | "name">): string {
  if (gpu.id === "rtx-spark") return "NVIDIA RTX Spark laptop";
  if (gpu.id.endsWith("-laptop")) return `${gpu.name.replace(/^NVIDIA\s+/i, "")} gaming laptop`;
  return gpu.name.replace(/^NVIDIA\s+/i, "");
}

export function getGpuRetailerLinks(gpu: Pick<GPU, "id" | "name">, locale: RetailerLocale = "en"): RetailerLink[] {
  const query = getGpuSearchQuery(gpu);
  const shortName = gpu.name.replace(/^NVIDIA GeForce\s+/i, "");
  const amazon = buildAmazonSearchUrl(query, locale);
  const amazonLabel =
    locale === "de"
      ? `${shortName} bei ${amazon.region} ansehen`
      : locale === "fr"
        ? `Voir la ${shortName} sur ${amazon.region}`
        : locale === "es"
          ? `Ver ${shortName} en ${amazon.region}`
          : locale === "pt"
            ? `Ver ${shortName} na ${amazon.region}`
            : `Check ${shortName} on ${amazon.region}`;
  const links: RetailerLink[] = [
    {
      id: `amazon-${gpu.id}`,
      label: amazonLabel,
      retailer: amazon.region,
      href: amazon.href,
      isAffiliate: amazon.isAffiliate,
    },
  ];
  if (locale === "en") {
    const newegg = buildNeweggSearchUrl(query);
    links.push({
      id: `newegg-${gpu.id}`,
      label: `Compare on Newegg`,
      retailer: "Newegg",
      href: newegg.href,
      isAffiliate: newegg.isAffiliate,
    });
  }
  return links;
}

export function resolveGeForceNowAffiliateUrl(
  rawConfig: string | undefined,
  officialUrl: string,
): { href: string; isAffiliate: boolean } {
  const trimmed = rawConfig?.trim();
  if (!trimmed) {
    return { href: officialUrl, isAffiliate: false };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { href: officialUrl, isAffiliate: false };
  }
  if (parsed.protocol !== "https:") {
    return { href: officialUrl, isAffiliate: false };
  }
  const updatedSearch = parsed.search.replace(
    /([?&](?:murl|u|url)=)(?=&|$)/i,
    (_, prefix: string) => `${prefix}${encodeURIComponent(officialUrl)}`,
  );
  if (updatedSearch !== parsed.search) {
    return {
      href: `${parsed.origin}${parsed.pathname}${updatedSearch}${parsed.hash}`,
      isAffiliate: true,
    };
  }
  return { href: trimmed, isAffiliate: true };
}

export function getGeForceNowLink(
  locale: RetailerLocale = "en",
  affiliateUrlOverride: string | undefined = GEFORCE_NOW_AFF_URL,
): RetailerLink {
  const official =
    locale === "de"
      ? "https://www.nvidia.com/de-de/geforce-now/memberships/"
      : locale === "fr"
        ? "https://www.nvidia.com/fr-fr/geforce-now/memberships/"
        : locale === "es"
          ? "https://www.nvidia.com/es-es/geforce-now/memberships/"
          : "https://www.nvidia.com/en-us/geforce-now/memberships/";
  const label =
    locale === "de"
      ? "GeForce NOW Ultimate-Tarife ansehen"
      : locale === "fr"
        ? "Voir les offres GeForce NOW Ultimate"
        : locale === "es"
          ? "Ver planes de GeForce NOW Ultimate"
          : locale === "pt"
            ? "Ver planos do GeForce NOW Ultimate"
            : "Check GeForce NOW Ultimate plans";
  const resolved = resolveGeForceNowAffiliateUrl(affiliateUrlOverride, official);
  return {
    id: "geforce-now-ultimate",
    label,
    retailer: "GeForce NOW",
    href: resolved.href,
    isAffiliate: resolved.isAffiliate,
  };
}

export function getLenovoBrazilGamingLink(): RetailerLink {
  return {
    id: "lenovo-br-gaming",
    label: "Ver notebooks gamer RTX 50 na Lenovo Brasil",
    retailer: "Lenovo Brasil",
    href: LENOVO_BR_AFF_URL || "https://www.lenovo.com/br/pt/gaming/",
    isAffiliate: Boolean(LENOVO_BR_AFF_URL),
  };
}

export function linkRel(isAffiliate: boolean): string {
  return isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer";
}

export function trackRetailerClick(target: string, placement: string, isAffiliate: boolean): void {
  trackAnalyticsEvent("Retailer click", "retailer_click", {
    target,
    placement,
    affiliate: isAffiliate ? "yes" : "no",
  });
}
