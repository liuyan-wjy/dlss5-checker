---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/dlss-5-price
source_file: app/(en)/dlss-5-price/page.tsx
sha256_prefix: 85bfad6df759
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronDown, Cloud, ExternalLink, ShieldCheck } from "lucide-react";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import Dlss5CostCalculator from "@/components/Dlss5CostCalculator";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { getGeForceNowLink, getGpuRetailerLinks, linkRel } from "@/lib/affiliates";
import { ALL_BENCHMARKS } from "@/lib/benchmarks";
import { OG_IMAGE_EN } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/dlss-5-price";
const TITLE = "DLSS 5 Price & Real Cost: Is It Free? GPU & Cloud Breakdown";
const DESCRIPTION =
  "The real DLSS 5 price is $0 for software. Compare GeForce NOW Ultimate ($19.99/mo), RTX 5050–5090 MSRPs ($249–$1,999), break-even math, and paid-mod traps.";
const PUBLISHED = "2026-12-14";
const REVIEWED = "2026-12-19";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/dlss-5-price",
  },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: PAGE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_EN.url],
  },
};

const SOURCES = {
  nvidiaLaunch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  nvidiaDlss: "https://www.nvidia.com/en-us/geforce/technologies/dlss/",
  nvidiaNov:
    "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  gfnMemberships: "https://www.nvidia.com/en-us/geforce-now/memberships/",
  gfnReqs: "https://www.nvidia.com/en-us/geforce-now/system-reqs/",
  gfnWarThunder: "https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/",
  wtPatch261: "https://warthunder.com/en/game/changelog/current/1924",
};

type GpuPriceRow = {
  id: string;
  name: string;
  shortName: string;
  vram: string;
  vramGb: number;
  msrp: number;
  targetRes: string;
  breakEvenMo: number;
  verdict: string;
  highlight?: boolean;
};

const DESKTOP_PRICE_ROWS: GpuPriceRow[] = [
  {
    id: "rtx-5050",
    name: "NVIDIA GeForce RTX 5050",
    shortName: "RTX 5050",
    vram: "8GB",
    vramGb: 8,
    msrp: 249,
    targetRes: "1080p (Performance SR)",
    breakEvenMo: 13,
    verdict: "Lowest official local MSRP; tight 8GB VRAM ceiling under heavy ray tracing.",
  },
  {
    id: "rtx-5060",
    name: "NVIDIA GeForce RTX 5060",
    shortName: "RTX 5060",
    vram: "8GB",
    vramGb: 8,
    msrp: 299,
    targetRes: "1080p High",
    breakEvenMo: 15,
    verdict: "Cheapest mainstream 1080p card; pair Neural Rendering with Balanced/Performance SR.",
  },
  {
    id: "rtx-5060-ti",
    name: "NVIDIA GeForce RTX 5060 Ti",
    shortName: "RTX 5060 Ti (8GB)",
    vram: "8GB",
    vramGb: 8,
    msrp: 379,
    targetRes: "1080p / Entry 1440p",
    breakEvenMo: 19,
    verdict: "Skip if the 16GB model is near MSRP — 8GB bottlenecks Neural Rendering + RT at 1440p.",
  },
  {
    id: "rtx-5060-ti",
    name: "NVIDIA GeForce RTX 5060 Ti",
    shortName: "RTX 5060 Ti (16GB)",
    vram: "16GB",
    vramGb: 16,
    msrp: 429,
    targetRes: "1440p Sweet Spot",
    breakEvenMo: 22,
    verdict: "Best VRAM-per-dollar value ($26.81/GB): only $50 above the 8GB card for double memory.",
    highlight: true,
  },
  {
    id: "rtx-5070",
    name: "NVIDIA GeForce RTX 5070",
    shortName: "RTX 5070",
    vram: "12GB",
    vramGb: 12,
    msrp: 549,
    targetRes: "1440p Ultra",
    breakEvenMo: 28,
    verdict: "Averaged 66 FPS (lowest card over 60 FPS) in GameGPU's NBA 2K27 max-RT launch test.",
    highlight: true,
  },
  {
    id: "rtx-5070-ti",
    name: "NVIDIA GeForce RTX 5070 Ti",
    shortName: "RTX 5070 Ti",
    vram: "16GB",
    vramGb: 16,
    msrp: 749,
    targetRes: "1440p Ultra / Entry 4K",
    breakEvenMo: 38,
    verdict: "Strong 4K entry point with 16GB VRAM headroom and Dynamic 6X MFG.",
  },
  {
    id: "rtx-5080",
    name: "NVIDIA GeForce RTX 5080",
    shortName: "RTX 5080",
    vram: "16GB",
    vramGb: 16,
    msrp: 999,
    targetRes: "4K High + DLSS SR",
    breakEvenMo: 50,
    verdict: "Same class of GPU powering GeForce NOW Ultimate cloud rigs; pairs well with 4K SR + MFG.",
  },
  {
    id: "rtx-5090",
    name: "NVIDIA GeForce RTX 5090",
    shortName: "RTX 5090",
    vram: "32GB",
    vramGb: 32,
    msrp: 1999,
    targetRes: "4K Max RT Flagship",
    breakEvenMo: 100,
    verdict: "No-compromise 32GB VRAM headroom; overkill if buying purely for the 4 live DLSS 5 titles.",
  },
];

const LIVE_GAMES_COST = [
  {
    game: "War Thunder",
    href: "/games/war-thunder-dlss-5",
    priceType: "Free-to-Play ($0)",
    badge: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
    gfnNote: "Live on RTX 50 / RTX Spark since Nov 11–12, 2026 (Eagle's Shadow; updated model Nov 25) and on GeForce NOW Ultimate since Nov 26, 2026 (driver 621.14+).",
  },
  {
    game: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    priceType: "Free-to-Play ($0)",
    badge: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
    gfnNote: "Live since Nov 23, 2026 on RTX 50, RTX Spark, and GeForce NOW Ultimate (driver 621.24+).",
  },
  {
    game: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    priceType: "Paid game (often on sale)",
    badge: "border-blue-500/35 bg-blue-500/12 text-blue-300",
    gfnNote: "Live since Nov 5, 2026 on RTX 50, RTX Spark, and GeForce NOW Ultimate (driver 621.14+).",
  },
  {
    game: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    priceType: "Paid game",
    badge: "border-blue-500/35 bg-blue-500/12 text-blue-300",
    gfnNote: "First live game (Sept 3, 2026; faster Oct 16 model) on RTX 50, RTX Spark, and GeForce NOW Ultimate.",
  },
];

const COST_TRAPS = [
  {
    title: "1. Mixing up free NVIDIA DLSS 5 with paid Patreon DLSS mods",
    body: "You'll often see Reddit threads (especially in r/skyrimmods) arguing about paying for third-party DLSS or frame-gen mods made by independent modders. Those have nothing to do with NVIDIA's official DLSS 5 Neural Rendering, which is $0 inside regular Game Ready drivers.",
  },
  {
    title: "2. Fake “DLSS 5 Pro” or “Universal Unlocker” download pages",
    body: "Nobody can sell you a legitimate standalone DLSS 5 installer or Android APK. Any site asking for money — or telling you to run an .exe to unlock DLSS 5 on GTX, RTX 30, or AMD cards — is unofficial and puts your PC and game accounts at risk.",
  },
  {
    title: "3. Replacing a healthy RTX 40 card before NVIDIA ships RTX 40 support",
    body: "NVIDIA says RTX 40 support is planned after RTX 50 tuning (no release date yet as of December 19, 2026). Spending $549+ just for the 4 currently live games rarely makes sense when one $19.99 month of GeForce NOW Ultimate lets you test all four live titles (NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet) first.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Is NVIDIA DLSS 5 free, or do you have to pay for it?",
    answer:
      "DLSS 5 software is 100% free ($0). There's no license fee, DLC charge, or NVIDIA App subscription. You get it automatically through NVIDIA Game Ready drivers (621.24 WHQL or newer covers all four live games) and normal game updates.",
  },
  {
    question: "What is the cheapest way to try DLSS 5 right now?",
    answer:
      "If you don't own an RTX 50 PC, the cheapest official option is GeForce NOW Ultimate at $19.99/month in the US (€21.99/month in Europe), which streams all four live DLSS 5 games on RTX 5080 cloud PCs (100-hour monthly playtime cap). Pair it with free-to-play War Thunder or Where Winds Meet and you won't even need to buy a game.",
  },
  {
    question: "What is the cheapest graphics card that runs DLSS 5 locally?",
    answer:
      "The GeForce RTX 5050 ($249 official US launch price, 8GB VRAM) is the cheapest desktop card with native DLSS 5, followed by the RTX 5060 ($299, 8GB). For 1440p without bumping into 8GB VRAM limits, the RTX 5060 Ti 16GB ($429) and RTX 5070 ($549) are much easier to recommend.",
  },
  {
    question: "Is GeForce NOW Ultimate or buying an RTX 50 card cheaper over time?",
    answer:
      "GeForce NOW Ultimate ($19.99/mo) wins for short-term testing or playing just a few titles: a full year costs $239.88 — still less than an RTX 5050 ($249) or RTX 5060 ($299). Buying an RTX 5060 pays for itself in Month 15, an RTX 5060 Ti 16GB in Month 22, and an RTX 5070 in Month 28 — or sooner if you sell your old GPU.",
  },
  {
    question: "Why do articles say DLSS 5 'costs' 50% to 70%?",
    answer:
      "They mean frame-rate (FPS) cost, not money. In early September 2026 NBA 2K27 tests without frame generation, GameGPU saw an RTX 5090 drop from 162 FPS to 68 FPS at 4K (~58% lower), and PC Gamer saw an RTX 5080 drop from 230 FPS to 93 FPS at 1440p (~60% lower). NVIDIA's faster October 2026 model cut GPU cost by roughly half and trimmed 4K VRAM use by ~20%.",
  },
  {
    question: "Do I have to buy new games to try DLSS 5?",
    answer:
      "Not if you don't want to. Two of the four live DLSS 5 games — War Thunder (live November 12, 2026) and Where Winds Meet (live November 23, 2026) — are free to play on PC. Only NBA 2K27 and Hogwarts Legacy are paid games.",
  },
];

export default function Dlss5PricePage() {
  const gfnLink = getGeForceNowLink("en");
  const rtx5060Links = getGpuRetailerLinks({ id: "rtx-5060", name: "NVIDIA GeForce RTX 5060" }, "en");
  const rtx5060TiLinks = getGpuRetailerLinks(
    { id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" },
    "en",
  );
  const fpsBenchmarks = ALL_BENCHMARKS.filter((b) => typeof b.fpsOff === "number" && typeof b.fpsOn === "number");

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": PAGE_URL,
      },
      inLanguage: "en",
      datePublished: PUBLISHED,
      dateModified: REVIEWED,
      image: OG_IMAGE_EN.url,
      author: {
        "@type": "Person",
        name: "liuyan-wjy",
        url: "https://www.dlss5.net/about",
      },
      publisher: {
        "@type": "Organization",
        name: "DLSS 5 Checker",
        url: "https://www.dlss5.net",
      },
      about: ["DLSS 5 price", "DLSS 5 cost", "Is DLSS 5 free", "RTX 50 MSRP", "GeForce NOW Ultimate pricing"],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net/" },
        { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.dlss5.net/guides" },
        { "@type": "ListItem", position: 3, name: "DLSS 5 Price & Real Cost", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-7 sm:py-9">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <Link href="/guides" className="hover:text-foreground">
            Guides
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground/90">DLSS 5 Price</span>
        </nav>

        {/* Answer-First Hero */}
        <header className="mb-5">
          <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-emerald-300">
              Free Software ($0)
            </span>
            <span className="text-muted-foreground">
              Checked <time dateTime={REVIEWED}>December 19, 2026</time> · 4 Live Games
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-[-0.022em] text-foreground [text-wrap:balance] sm:text-4xl">
            DLSS 5 Price &amp; Real Cost: Is It Free or Paid?
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/90 [text-wrap:pretty] sm:text-lg">
            <strong>The real DLSS 5 price is $0</strong> — NVIDIA includes it free inside Game Ready
            drivers, with no license fee, DLC, or subscription required. What actually costs money is the
            hardware or cloud plan needed to run it: <strong>$0</strong> if you already have a GeForce
            RTX 50 PC, <strong>$19.99/month</strong> on GeForce NOW Ultimate, or{" "}
            <strong>$249–$1,999 (official US launch prices)</strong> for an RTX 50 desktop card.
          </p>

          {/* 3-Tier Real-Cost Strip */}
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5">
              <p className="text-xs font-medium text-emerald-300/90">1. DLSS 5 Software</p>
              <p className="mt-0.5 text-2xl font-extrabold text-emerald-300 tabular-nums">$0</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Free with Game Ready Driver 621.24 WHQL+ and supported game updates.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <p className="text-xs font-medium text-foreground/80">2. Cheapest Without RTX 50</p>
              <p className="mt-0.5 text-2xl font-extrabold text-foreground tabular-nums">
                $19.99<span className="text-sm font-semibold text-muted-foreground">/mo</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                GeForce NOW Ultimate (RTX 5080 cloud PCs, 100 hrs/mo cap; €21.99/mo in EU).
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <p className="text-xs font-medium text-foreground/80">3. Cheapest RTX 50 Card</p>
              <p className="mt-0.5 text-2xl font-extrabold text-blue-300 tabular-nums">
                $249<span className="text-sm font-semibold text-muted-foreground">+ launch</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                RTX 5050 ($249) or RTX 5060 ($299) for 1080p; RTX 5060 Ti 16GB ($429) for 1440p.
              </p>
            </div>
          </div>

          {/* Quick Jump Navigation */}
          <nav aria-label="On this page" className="mt-4 flex flex-wrap gap-2 text-xs">
            {[
              { href: "#calculator", label: "Cost Calculator" },
              { href: "#gpu-ladder", label: "VRAM Value" },
              { href: "#price-matrix", label: "Full Price Table" },
              { href: "#fps-cost", label: "FPS vs. Dollar Cost" },
              { href: "#myths", label: "Paid-Mod Traps" },
              { href: "#hidden-costs", label: "Free Games & Extras" },
              { href: "#faq", label: "FAQ" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/10 bg-white/[0.02] px-3 text-muted-foreground transition-colors [@media(hover:hover)]:hover:border-blue-400 [@media(hover:hover)]:hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Interactive Cost & Break-Even Simulator */}
        <Dlss5CostCalculator />

        {/* Static Bespoke SVG Visual: Price-to-VRAM Value Ladder */}
        <section id="gpu-ladder" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Which RTX 50 Card Gives You the Most VRAM per Dollar?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            DLSS 5 Neural Rendering runs alongside ray tracing, so running short on VRAM hurts just as
            much as overspending. Here&apos;s how all eight RTX 50 desktop cards stack up by NVIDIA&apos;s
            official US launch price and cost per gigabyte of VRAM.
          </p>

          <figure
            aria-labelledby="price-ladder-caption"
            className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-6"
          >
            {/* Desktop / Tablet SVG Horizontal Bar Chart */}
            <svg
              viewBox="0 0 680 340"
              className="hidden h-auto w-full sm:block"
              role="img"
              aria-label="Horizontal bar chart comparing official NVIDIA launch MSRPs from RTX 5050 at $249 (8GB) to RTX 5090 at $1,999 (32GB), highlighting RTX 5060 Ti 16GB at $429 ($26.81 per GB) as the lowest cost per GB of VRAM."
            >
              {DESKTOP_PRICE_ROWS.map((row, idx) => {
                const y = 16 + idx * 38;
                const barMaxW = 330;
                const barW = Math.max(36, Math.round((row.msrp / 1999) * barMaxW));
                const perGb = (row.msrp / row.vramGb).toFixed(2);
                const isBestVramValue = row.shortName === "RTX 5060 Ti (16GB)";
                const fill = isBestVramValue
                  ? "#34d399"
                  : row.highlight
                    ? "#60a5fa"
                    : "rgba(255,255,255,0.28)";
                return (
                  <g key={row.shortName}>
                    <text
                      x="0"
                      y={y + 18}
                      fill={row.highlight ? "#f8fafc" : "rgba(255,255,255,0.78)"}
                      fontSize="12.5"
                      fontWeight={row.highlight ? "700" : "500"}
                    >
                      {row.shortName}
                    </text>
                    <rect
                      x="156"
                      y={y + 4}
                      width={barMaxW}
                      height="20"
                      rx="5"
                      fill="rgba(255,255,255,0.05)"
                    />
                    <rect x="156" y={y + 4} width={barW} height="20" rx="5" fill={fill} />
                    <text
                      x={156 + barW + 10}
                      y={y + 18}
                      fill={isBestVramValue ? "#6ee7b7" : "#e2e8f0"}
                      fontSize="12"
                      fontWeight="700"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      ${row.msrp.toLocaleString("en-US")} · {row.vram} (${perGb}/GB)
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Mobile High-Legibility Bar List */}
            <div className="space-y-3 sm:hidden">
              {DESKTOP_PRICE_ROWS.map((row) => {
                const pct = Math.max(12, Math.round((row.msrp / 1999) * 100));
                const perGb = (row.msrp / row.vramGb).toFixed(2);
                const isBestVramValue = row.shortName === "RTX 5060 Ti (16GB)";
                const barCls = isBestVramValue
                  ? "bg-emerald-400"
                  : row.highlight
                    ? "bg-blue-400"
                    : "bg-white/30";
                return (
                  <div key={`m-bar-${row.shortName}`} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className={row.highlight ? "font-bold text-foreground" : "font-medium text-foreground/85"}>
                        {row.shortName}
                      </span>
                      <span
                        className={`font-bold tabular-nums ${
                          isBestVramValue ? "text-emerald-300" : "text-foreground/90"
                        }`}
                      >
                        ${row.msrp.toLocaleString("en-US")} · {row.vram} (${perGb}/GB)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div className={`h-full rounded-full ${barCls}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <figcaption id="price-ladder-caption" className="mt-4 text-xs leading-relaxed text-muted-foreground">
              <strong>Best value jump:</strong> Moving from the RTX 5060 Ti 8GB ($379) to the{" "}
              <strong className="text-emerald-300">RTX 5060 Ti 16GB ($429)</strong> costs just $50 more
              (+13%) and doubles your VRAM to 16GB ($26.81/GB — the lowest cost per GB in the whole lineup).
              Actual store prices vary by brand and stock.
            </figcaption>
          </figure>
        </section>

        {/* Full Price Matrix: Desktop Table + Mobile Stacked Cards */}
        <section id="price-matrix" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            DLSS 5 Price Comparison: Cloud vs. Desktop Cards &amp; Laptops
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Compare NVIDIA&apos;s official US launch prices with how many months of GeForce NOW Ultimate
            ($19.99/month) it takes to match each card. Want model-by-model benchmarks and laptop power
            limits? See our{" "}
            <Link href="/dlss-5-rtx-50-series" className="text-blue-400 hover:underline">
              RTX 50 Series DLSS 5 guide
            </Link>
            .
          </p>

          {/* Desktop Table */}
          <div className="mt-5 hidden overflow-hidden rounded-xl border border-white/10 md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.04] text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Option / Model</th>
                  <th className="px-4 py-3 font-semibold">Launch Price</th>
                  <th className="px-4 py-3 font-semibold">VRAM</th>
                  <th className="px-4 py-3 font-semibold">Best For</th>
                  <th className="px-4 py-3 font-semibold">Cloud Break-Even</th>
                  <th className="px-4 py-3 font-semibold">Quick Take</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                <tr className="bg-emerald-500/[0.05]">
                  <td className="px-4 py-3 font-semibold text-emerald-300">GeForce NOW Ultimate</td>
                  <td className="px-4 py-3 font-bold tabular-nums text-emerald-300">$19.99/mo</td>
                  <td className="px-4 py-3 text-muted-foreground">Cloud RTX 5080</td>
                  <td className="px-4 py-3 text-foreground/90">Any PC / Mac / Phone</td>
                  <td className="px-4 py-3 tabular-nums text-emerald-300">Baseline ($0 upfront)</td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    100h/mo playtime cap. Streams all 4 live DLSS 5 games (NBA 2K27, Hogwarts Legacy, War Thunder &amp; Where Winds Meet).
                  </td>
                </tr>
                {DESKTOP_PRICE_ROWS.map((row) => (
                  <tr key={row.shortName} className={row.highlight ? "bg-white/[0.03]" : ""}>
                    <td className="px-4 py-3 font-semibold text-foreground">{row.shortName}</td>
                    <td className="px-4 py-3 font-bold tabular-nums text-blue-300">
                      ${row.msrp.toLocaleString("en-US")}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-foreground/90">{row.vram}</td>
                    <td className="px-4 py-3 text-foreground/85">{row.targetRes}</td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">
                      Month {row.breakEvenMo}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                      {row.verdict}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">RTX 50 Laptops / RTX Spark</td>
                  <td className="px-4 py-3 font-semibold text-muted-foreground">Varies by OEM</td>
                  <td className="px-4 py-3 text-foreground/90">8GB–24GB / Shared</td>
                  <td className="px-4 py-3 text-foreground/85">Portable 1080p–1440p</td>
                  <td className="px-4 py-3 text-muted-foreground">Full laptop cost</td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    All RTX 5050–5090 Laptop GPUs and RTX Spark PCs support DLSS 5; check TGP and 8GB vs 12GB SKU specs.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards (Zero horizontal overflow) */}
          <div className="mt-5 space-y-3 md:hidden">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-bold text-emerald-300">GeForce NOW Ultimate (Cloud)</p>
                <p className="text-base font-extrabold text-emerald-300 tabular-nums">$19.99/mo</p>
              </div>
              <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 text-xs">
                <dt className="text-muted-foreground">Hardware class</dt>
                <dd className="font-medium text-foreground">RTX 5080 cloud rigs</dd>
                <dt className="text-muted-foreground">Monthly cap</dt>
                <dd className="font-medium text-foreground">100 hours / month</dd>
              </dl>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Zero hardware purchase; streams all 4 live DLSS 5 games (NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet).
              </p>
            </div>
            {DESKTOP_PRICE_ROWS.map((row) => (
              <div
                key={`mobile-${row.shortName}`}
                className={`rounded-xl border p-4 ${
                  row.highlight
                    ? "border-blue-400/35 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-bold text-foreground">{row.shortName}</p>
                  <p className="text-base font-extrabold text-blue-300 tabular-nums">
                    ${row.msrp.toLocaleString("en-US")} MSRP
                  </p>
                </div>
                <dl className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 text-xs">
                  <dt className="text-muted-foreground">VRAM / Tier</dt>
                  <dd className="font-medium text-foreground">
                    {row.vram} · {row.targetRes}
                  </dd>
                  <dt className="text-muted-foreground">Cloud break-even</dt>
                  <dd className="font-medium text-foreground tabular-nums">Month {row.breakEvenMo}</dd>
                </dl>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{row.verdict}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Dollar Cost vs FPS Cost */}
        <section id="fps-cost" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Dollar Price vs. FPS Cost: Why Headlines Say DLSS 5 &ldquo;Costs&rdquo; 50%–70%
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            If you searched &ldquo;DLSS 5 cost,&rdquo; you&apos;ve probably seen headlines about a
            50%–73% hit. That&apos;s frame-rate overhead, not a price tag. Older DLSS features exist to
            boost FPS; DLSS 5 Neural Rendering adds a real-time AI lighting pass on top of the frame,
            trading GPU power for more realistic lighting and materials.
          </p>

          <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-6">
            <p className="text-xs font-semibold text-muted-foreground">
              Early NBA 2K27 launch tests (September model, before NVIDIA&apos;s October speedup)
            </p>
            {fpsBenchmarks.map((row) => {
              const off = row.fpsOff ?? 100;
              const on = row.fpsOn ?? 50;
              const dropPct = Math.round(((off - on) / off) * 100);
              const onWidth = Math.max(12, Math.round((on / off) * 100));
              return (
                <div key={row.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-foreground">
                      {row.gpu} · {row.resolution} ({row.source})
                    </span>
                    <span className="font-bold text-amber-300 tabular-nums">
                      {off} FPS → {on} FPS (-{dropPct}%)
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-400/80"
                      style={{ width: `${onWidth}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {row.settings}.{" "}
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      Source: {row.source} ↗
                    </a>
                  </p>
                </div>
              );
            })}
            <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-foreground/85">
              <strong>October 2026 efficiency update:</strong> NVIDIA shipped a faster ~118M-parameter
              DLSS 5 model on October 16 (and in Hogwarts Legacy, War Thunder, and Where Winds Meet)
              cutting GPU cost by roughly half and 4K VRAM usage by ~20%. In practice, pairing Neural
              Rendering with DLSS Super Resolution + Multi Frame Generation is how RTX 50 cards keep smooth
              frame rates — see our{" "}
              <Link href="/dlss-5-system-requirements#benchmarks" className="text-blue-400 hover:underline">
                full DLSS 5 benchmark table
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section: 3 Paid DLSS 5 Traps */}
        <section id="myths" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Why Some Gamers Think DLSS 5 Costs Money (3 Traps to Avoid)
          </h2>
          <div className="mt-5 space-y-4">
            {COST_TRAPS.map((trap) => (
              <div
                key={trap.title}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
              >
                <h3 className="flex items-start gap-2.5 text-base font-bold text-foreground">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{trap.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{trap.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Wondering about unofficial tools like DLSS 5 Swapper or DLSS 5 for All? See our breakdown in{" "}
            <Link href="/dlss-5-mods" className="text-blue-400 hover:underline">
              DLSS 5 mods: what they are and what they risk
            </Link>
            .
          </p>
        </section>

        {/* Section: Free-to-Play Shortcut & Hidden Upgrade Costs */}
        <section id="hidden-costs" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Can You Test DLSS 5 for $0? Free Games &amp; Hidden Upgrade Costs
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Before budgeting for a card or cloud plan, check two things people often forget — starting
            with the good news: <strong>two of the four live DLSS 5 games are completely free to play</strong>.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {LIVE_GAMES_COST.map((item) => (
              <div
                key={item.game}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link href={item.href} className="font-bold text-foreground hover:text-blue-400">
                    {item.game} →
                  </Link>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${item.badge}`}>
                    {item.priceType}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.gfnNote}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
              <ShieldCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Extra PC costs to check before buying a card</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>
                  <strong>Power supply &amp; 12V-2x6 cable:</strong> Moving from an RTX 3060 or GTX card
                  to an RTX 5070 Ti, 5080, or 5090 may mean upgrading to a newer ATX 3.0/3.1 PSU ($90–$180).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>
                  <strong>No Windows 11 upgrade required for the driver:</strong> NVIDIA&apos;s Game Ready
                  621.47 WHQL driver (December 1, 2026) still supports Windows 10 64-bit and Windows 11 —
                  just check whether the specific game you want requires Windows 11.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>
                  <strong>GeForce NOW 100-hour monthly cap:</strong> Paid Ultimate plans include 100 hours
                  per month (~3.3 hours a day); heavier players have to pay extra for additional hour blocks.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Upgrade & Cloud Conversion Card */}
        <UpgradeOptionsCard
          gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
          placement="dlss-5-price-bottom"
          locale="en"
          heading="Compare live RTX 50 prices or try GeForce NOW Ultimate"
          featuredLinks={[...rtx5060Links.slice(0, 1), ...rtx5060TiLinks.slice(0, 1)]}
        />

        {/* Email Alert Form */}
        <UpdateAlertForm
          sourcePage="dlss-5-price"
          locale="en"
          heading="Waiting for RTX 40 support instead of buying an RTX 50?"
          description="Get one quick email only when NVIDIA announces an RTX 40 DLSS 5 date or adds a new live DLSS 5 game. Double opt-in, zero spam."
        />

        {/* FAQ Section */}
        <section id="faq" className="my-12">
          <h2 className="mb-4 text-2xl font-bold tracking-[-0.012em] text-foreground">
            Quick answers about DLSS 5 pricing
          </h2>
          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5"
              >
                <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Primary Sources Strip */}
        <section className="my-10 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm">
          <h2 className="text-lg font-bold text-foreground">Official pricing &amp; release references</h2>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm">
            <li>
              <a
                href={SOURCES.nvidiaLaunch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA GeForce: DLSS 5 3D-Guided Neural Rendering launch guide
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnMemberships}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA GeForce NOW Ultimate membership plans ($19.99/mo US)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnWarThunder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA GeForce NOW Thursday: War Thunder DLSS 5 confirmation (Nov 26, 2026)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.wtPatch261}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                War Thunder Update 2.61.0.42: DLSS Neural Rendering model update (Nov 25, 2026)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaDlss}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA DLSS technology &amp; official RTX 50 hardware matrix
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={gfnLink.href}
                target="_blank"
                rel={linkRel(gfnLink.isAffiliate)}
                className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
              >
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                Check GeForce NOW Ultimate availability
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-3 text-xs">
            <Link href="/dlss-5-rtx-50-series" className="text-blue-400 hover:underline">
              RTX 50 Series VRAM Guide
            </Link>
            <Link href="/dlss-5-download" className="text-blue-400 hover:underline">
              DLSS 5 Download &amp; Setup
            </Link>
            <Link href="/dlss-5-supported-cards" className="text-blue-400 hover:underline">
              DLSS 5 Supported Cards
            </Link>
            <Link href="/dlss-5-rtx-40-series" className="text-blue-400 hover:underline">
              RTX 40 Planned Status
            </Link>
            <Link href="/dlss-5-ps5" className="text-blue-400 hover:underline">
              PS5, Xbox &amp; Switch 2 Guide
            </Link>
          </div>
        </section>

        <ArticleTrustBlock locale="en" reviewedAt={REVIEWED} />
      </main>
    </>
  );
}
