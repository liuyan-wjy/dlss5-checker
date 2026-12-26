---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/dlss-5-rtx-50-series
source_file: app/(en)/dlss-5-rtx-50-series/page.tsx
sha256_prefix: 60f8efb91bca
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { getGpuRetailerLinks } from "@/lib/affiliates";
import { ALL_BENCHMARKS, BENCHMARK_MODEL_LABELS } from "@/lib/benchmarks";
import { ALL_GPUS, type GPU } from "@/lib/gpu-search";
import { OG_IMAGE_EN } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/dlss-5-rtx-50-series";
const TITLE = "DLSS 5 on RTX 50 Series: 5060, 5060 Ti, 5070 & 5080 Guide";
const DESCRIPTION =
  "Every RTX 50 desktop and laptop GPU supports DLSS 5 now. Compare RTX 5060, 5060 Ti, 5070, 5080, and 5090 VRAM tiers, live games, and real benchmarks.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/dlss-5-rtx-50-series",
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
  },
};

const rtx50DesktopCards = ALL_GPUS.filter(
  (gpu) => gpu.series === "RTX 50" && !gpu.id.endsWith("-laptop"),
);
const rtx50LaptopAndSparkCards = ALL_GPUS.filter(
  (gpu) => (gpu.series === "RTX 50" && gpu.id.endsWith("-laptop")) || gpu.series === "RTX Spark",
);

const CARD_ROLE: Record<string, string> = {
  "rtx-5090": "4K max RT + Neural Rendering flagship headroom",
  "rtx-5080": "4K with DLSS Super Resolution / high-refresh 1440p",
  "rtx-5070-ti": "1440p ultra / entry 4K with 16GB VRAM buffer",
  "rtx-5070": "1440p sweet spot (66 FPS avg in GameGPU launch test)",
  "rtx-5060-ti": "1080p high / 1440p (pick 16GB SKU over 8GB for NR)",
  "rtx-5060": "Cheapest mainstream 1080p entry into DLSS 5",
  "rtx-5050": "Entry 1080p DLSS 5 path; use aggressive Super Resolution",
  "rtx-5090-laptop": "Flagship mobile 1440p / 4K (power-limit dependent)",
  "rtx-5080-laptop": "High-end 1440p laptop with 16GB VRAM",
  "rtx-5070-ti-laptop": "1440p laptop sweet spot with 12GB VRAM",
  "rtx-5070-laptop": "1080p / 1440p (verify 12GB vs 8GB SKU before buying)",
  "rtx-5060-laptop": "Mainstream 1080p DLSS 5 gaming laptop (8GB VRAM)",
  "rtx-5050-laptop": "Entry 1080p DLSS 5 laptop (8GB VRAM)",
  "rtx-spark": "Integrated Blackwell laptop chip with shared memory",
};

const liveGames = [
  {
    game: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    date: "September 3, 2026 (October 16 faster model)",
    driver: "616.64 WHQL or newer",
  },
  {
    game: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    date: "November 5, 2026",
    driver: "621.14 WHQL or newer",
  },
  {
    game: "War Thunder",
    href: "/dlss-5-games",
    date: "November 12, 2026",
    driver: "Current Game Ready driver",
  },
  {
    game: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    date: "November 23, 2026 (November 24 outside NA)",
    driver: "621.24 WHQL or newer",
  },
];

const faqItems = [
  {
    question: "Does RTX 5060 support DLSS 5?",
    answer:
      "Yes. The GeForce RTX 5060 natively supports DLSS 5 Neural Rendering today in all four live games (NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet), along with DLSS 4.5 Dynamic 6X Multi Frame Generation. Because the RTX 5060 has 8GB of VRAM, plan to run DLSS 5 at 1080p with Super Resolution on Balanced or Performance rather than maxing 1440p ray tracing.",
  },
  {
    question: "Does RTX 5060 Ti support DLSS 5, and does 8GB vs 16GB matter?",
    answer:
      "Yes, both the 8GB and 16GB RTX 5060 Ti models support DLSS 5 natively. Capacity still matters: Neural Rendering adds compute and memory pressure on top of ray tracing, so the 16GB RTX 5060 Ti gives far better headroom at 1440p than the 8GB model.",
  },
  {
    question: "Is RTX 5070 enough for DLSS 5 at 1440p?",
    answer:
      "Yes. With 12GB of VRAM and higher compute than the 5060 class, the RTX 5070 is the practical 1440p sweet spot for DLSS 5. In GameGPU's NBA 2K27 test with the heavier September launch model (max ray tracing, no frame generation), the RTX 5070 averaged 66 FPS and was the lowest card in the test to stay above 60 FPS, before NVIDIA's faster October model arrived.",
  },
  {
    question: "Is DLSS 5 only for the RTX 50 series?",
    answer:
      "For local PC play right now, yes: DLSS 5 Neural Rendering runs officially only on GeForce RTX 50 desktop and laptop GPUs and RTX Spark laptops. NVIDIA has said RTX 40 support is planned after RTX 50 optimization, but as of December 2, 2026 there is no RTX 40 release date. Players without an RTX 50 PC can only stream DLSS 5 on qualifying GeForce NOW Ultimate RTX 5080 rigs.",
  },
  {
    question: "What is the best GPU for DLSS 5 right now?",
    answer:
      "For the lowest entry price at 1080p, pick the RTX 5060. For the best 1440p balance of price, VRAM, and frame rate, pick the RTX 5070 (12GB) or RTX 5060 Ti 16GB. For 4K with heavy ray tracing and Neural Rendering enabled, step up to the RTX 5070 Ti (16GB), RTX 5080 (16GB), or RTX 5090 (32GB).",
  },
  {
    question: "Do RTX 5060 and RTX 5070 laptops support DLSS 5?",
    answer:
      "Yes. Every GeForce RTX 50 Laptop GPU from RTX 5050 Laptop through RTX 5090 Laptop is confirmed for DLSS 5. Before buying a laptop, check the notebook's GPU power limit (TGP), verify whether an RTX 5070 Laptop SKU ships with 8GB or 12GB of VRAM, and make sure the game runs on the discrete RTX GPU rather than integrated graphics.",
  },
  {
    question: "What driver and Windows version do RTX 50 cards need for DLSS 5?",
    answer:
      "Install NVIDIA Game Ready Driver 621.24 WHQL or newer through the NVIDIA App or nvidia.com to cover all four live DLSS 5 games (NBA 2K27 started on 616.64 WHQL and Hogwarts Legacy on 621.14 WHQL). NVIDIA's driver page lists Windows 10 64-bit and Windows 11 for Game Ready 621.47 WHQL (December 1, 2026). A driver being available on Windows 10 does not guarantee every game runs DLSS 5 there, so also check each game's Windows requirement.",
  },
];

function GpuTable({
  cards,
  caption,
}: {
  cards: GPU[];
  caption: string;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[640px] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border bg-muted/40 text-left">
            <th className="px-4 py-3 font-semibold">GPU</th>
            <th className="px-4 py-3 font-semibold">VRAM</th>
            <th className="px-4 py-3 font-semibold">DLSS 5</th>
            <th className="px-4 py-3 font-semibold">Best role for DLSS 5</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((gpu, index) => (
            <tr
              key={gpu.id}
              id={gpu.id}
              className={`scroll-mt-24 border-b border-border/50 ${index % 2 ? "bg-muted/15" : ""}`}
            >
              <td className="px-4 py-3 font-medium whitespace-nowrap">{gpu.name}</td>
              <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{gpu.vram}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-1 text-xs text-green-300">
                  Confirmed
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {CARD_ROLE[gpu.id] ?? "Confirmed RTX 50 DLSS 5 support"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Dlss5Rtx50SeriesPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "DLSS 5 Checker",
        item: "https://www.dlss5.net",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "DLSS 5 Supported Cards",
        item: "https://www.dlss5.net/dlss-5-supported-cards",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "RTX 50 Series DLSS 5 Guide",
        item: PAGE_URL,
      },
    ],
  };

  const articleJsonLd = {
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
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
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
    about: [
      "DLSS 5 RTX 50 series",
      "RTX 5060 DLSS 5",
      "RTX 5060 Ti DLSS 5",
      "RTX 5070 DLSS 5",
      "Best GPU for DLSS 5",
    ],
  };

  const rtx50DesktopFeaturedLinks = [
    getGpuRetailerLinks({ id: "rtx-5060", name: "NVIDIA GeForce RTX 5060" }, "en")[0],
    getGpuRetailerLinks({ id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" }, "en")[0],
    getGpuRetailerLinks({ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070" }, "en")[0],
  ];
  const rtx50LaptopFeaturedLinks = [
    getGpuRetailerLinks({ id: "rtx-5060-laptop", name: "NVIDIA GeForce RTX 5060 Laptop GPU" }, "en")[0],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <Link href="/dlss-5-supported-cards" className="hover:text-foreground transition-colors">
            Supported cards
          </Link>
          <span className="mx-2">/</span>
          <span>RTX 50 series</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-green-400 mb-3">
            Confirmed · Last checked December 2, 2026
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            DLSS 5 on RTX 50 Series: 5060, 5060 Ti, 5070, 5080 &amp; 5090 Guide
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Yes—every GeForce RTX 50 desktop and laptop GPU (from RTX 5050 and RTX 5060 through
            RTX 5090) plus RTX Spark laptops natively supports DLSS 5 Neural Rendering right now.
            Because all RTX 50 models are equally eligible in the four live games,{" "}
            <strong className="text-foreground">
              VRAM capacity (8GB vs 12GB vs 16GB+) and target resolution
            </strong>{" "}
            are what actually separate a smooth DLSS 5 experience from a bottlenecked one.
          </p>
        </header>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Best GPU for DLSS 5 by budget and resolution</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-card/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-400 mb-1">
                Lowest entry (1080p)
              </p>
              <h3 className="text-lg font-bold mb-2">RTX 5060 (8GB)</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Full DLSS 5 + DLSS 4.5 Dynamic 6X MFG support at the lowest desktop price. Stick to
                1080p and pair Neural Rendering with Super Resolution Balanced or Performance so the
                8GB buffer stays out of spillover.
              </p>
            </div>
            <div className="rounded-lg border border-green-500/40 bg-green-500/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-green-400 mb-1">
                1440p sweet spot
              </p>
              <h3 className="text-lg font-bold mb-2">RTX 5070 (12GB) / 5060 Ti 16GB</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Clears the 8GB VRAM wall. GameGPU measured{" "}
                <strong className="text-foreground">66 FPS average</strong> on the RTX 5070 with
                max ray tracing and no frame generation even on the heavier launch model—the lowest
                card in their test above 60 FPS.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-1">
                4K &amp; heavy RT
              </p>
              <h3 className="text-lg font-bold mb-2">RTX 5070 Ti / 5080 / 5090</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                16GB to 32GB VRAM and the raw compute needed to absorb DLSS 5&apos;s frame-rate cost (50–73%
                lower in launch-model tests) before Multi Frame Generation fills out high-refresh displays.
              </p>
            </div>
          </div>

          <figure
            className="mt-6 rounded-xl border border-border bg-card/40 p-4 sm:p-5"
            aria-labelledby="vram-tiers-caption"
          >
            <figcaption id="vram-tiers-caption" className="mb-4">
              <span className="block text-base font-bold text-foreground">
                RTX 50 VRAM &amp; resolution tiers for DLSS 5 Neural Rendering
              </span>
              <span className="block text-xs text-muted-foreground">
                Every tier is officially supported; bar width compares VRAM headroom (8GB to 32GB).
              </span>
            </figcaption>
            <div
              role="img"
              aria-label="VRAM headroom tiers for DLSS 5 across RTX 50 cards: 8GB for 1080p entry (RTX 5050, 5060, 5060 Laptop), 12GB for 1440p sweet spot (RTX 5070, 5070 Ti Laptop), 16GB for 1440p Ultra and 4K (RTX 5060 Ti 16GB, 5070 Ti, 5080), and 24GB to 32GB for flagship 4K (RTX 5090 Laptop, RTX 5090)."
              className="space-y-3 text-xs sm:text-sm"
            >
              {[
                {
                  tier: "8GB · 1080p entry",
                  cards: "RTX 5050, RTX 5060, RTX 5060 Laptop",
                  width: "25%",
                  bar: "bg-blue-500/80",
                },
                {
                  tier: "12GB · 1440p sweet spot",
                  cards: "RTX 5070, RTX 5070 Ti Laptop",
                  width: "37.5%",
                  bar: "bg-green-500/80",
                },
                {
                  tier: "16GB · 1440p Ultra / 4K",
                  cards: "RTX 5060 Ti 16GB, RTX 5070 Ti, RTX 5080",
                  width: "50%",
                  bar: "bg-emerald-400/80",
                },
                {
                  tier: "24GB–32GB · Flagship 4K",
                  cards: "RTX 5090 Laptop (24GB), RTX 5090 (32GB)",
                  width: "100%",
                  bar: "bg-purple-500/80",
                },
              ].map((row) => (
                <div key={row.tier}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <span className="font-semibold text-foreground">{row.tier}</span>
                    <span className="text-xs text-muted-foreground">{row.cards}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/50">
                    <div className={`h-full rounded-full ${row.bar}`} style={{ width: row.width }} />
                  </div>
                </div>
              ))}
            </div>
          </figure>

          <p className="mb-4 mt-4 leading-relaxed text-foreground/80">
            Launch prices, VRAM per dollar and laptop options are side by side in our{" "}
            <Link href="/dlss-5-price" className="text-blue-400 hover:underline">DLSS 5 price guide</Link>.
          </p>
          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070-ti", name: "NVIDIA GeForce RTX 5070 Ti", dlss5_support: "confirmed" }}
            placement="rtx-50-series-guide"
            heading="Compare current RTX 5060, 5060 Ti, 5070 & 5070 Ti prices"
            featuredLinks={rtx50DesktopFeaturedLinks}
          />
        </section>

        <section className="mb-10 space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">All confirmed RTX 50 desktop GPUs</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Every desktop RTX 50 card includes DLSS 5 Neural Rendering plus the full DLSS 4.5
              feature stack (Super Resolution, DLAA, Ray Reconstruction, 4X MFG, and Dynamic 6X
              MFG).
            </p>
            <GpuTable cards={rtx50DesktopCards} caption="Confirmed RTX 50 desktop GPUs for DLSS 5" />
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2">RTX 50 Laptop GPUs and RTX Spark</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Laptop GPUs share the same DLSS 5 feature eligibility as desktop cards, but real frame
              rates depend heavily on notebook cooling and GPU wattage (TGP). Never assume a laptop
              card matches the desktop model with the same number.
            </p>
            <GpuTable
              cards={rtx50LaptopAndSparkCards}
              caption="Confirmed RTX 50 laptop GPUs and RTX Spark for DLSS 5"
            />
          </div>
        </section>

        <section className="mb-10 space-y-5 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">
            Model-by-model reality check: 5060 vs 5060 Ti vs 5070 vs 5080
          </h2>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              RTX 5060 &amp; RTX 5060 Ti: watch the 8GB vs 16GB split
            </h3>
            <p>
              Both the RTX 5060 (8GB) and RTX 5060 Ti (8GB / 16GB) are officially supported for
              DLSS 5 Neural Rendering—no workaround or mod is required. The real catch is VRAM.
              Neural Rendering runs an AI lighting and material pass on top of the game&apos;s own
              textures and ray tracing. Even after NVIDIA&apos;s October 16, 2026 update trimmed
              VRAM usage by roughly 20% at 4K, 8GB cards still tighten up quickly at 1440p. If you
              are buying a 5060-class card specifically for DLSS 5, the{" "}
              <strong className="text-foreground">16GB RTX 5060 Ti</strong> ages far better than an
              8GB model.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              RTX 5070 &amp; RTX 5070 Ti: where 1440p DLSS 5 feels natural
            </h3>
            <p>
              The RTX 5070 (12GB) is the most balanced mainstream pick for 1440p monitors, and the
              RTX 5070 Ti (16GB) adds the VRAM buffer needed if you plan to push 1440p ultra ray
              tracing or step up to 4K with DLSS Super Resolution. Unlike RTX 40 cards—where DLSS 5
              is still planned with no release date—an RTX 5070 or 5070 Ti runs all four live games
              today.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              RTX 5080 &amp; RTX 5090: built for 4K Neural Rendering
            </h3>
            <p>
              Independent 4K testing showed just how heavy DLSS 5 is without frame generation: PC
              Gamer recorded the RTX 5080 dropping from 183 FPS to 49 FPS at 4K Ultra with ray
              tracing on the September model (and 230 to 93 FPS at 1440p), while GameGPU measured
              the RTX 5090 moving from 162 FPS to 68 FPS at 4K. Multi Frame Generation raises
              displayed FPS dramatically, but input latency still tracks your underlying rendered
              frame rate—which is why 4K buyers benefit most from 5080 and 5090 compute.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              RTX 5060 &amp; RTX 5070 Laptops: two traps to check before checkout
            </h3>
            <p>
              First, NVIDIA lists both <strong className="text-foreground">8GB and 12GB</strong>{" "}
              configurations for the RTX 5070 Laptop GPU, so always verify the exact SKU spec sheet.
              Second, if the Neural Rendering toggle appears greyed out on an RTX 50 laptop, Windows
              may be launching the game on integrated graphics—set the game to{" "}
              <strong className="text-foreground">High performance</strong> in Windows Display
              Graphics settings or enable the laptop&apos;s discrete-GPU (MUX) mode, then restart
              the game.
            </p>
            <UpgradeOptionsCard
              gpu={{
                id: "rtx-5070-laptop",
                name: "NVIDIA GeForce RTX 5070 Laptop GPU",
                dlss5_support: "confirmed",
              }}
              placement="rtx-50-series-laptops"
              heading="Compare RTX 5060 & RTX 5070 gaming laptop listings"
              featuredLinks={rtx50LaptopFeaturedLinks}
              showCloudOption={false}
            />
          </div>
        </section>

        <section id="benchmarks" className="mb-10 space-y-4 text-foreground/80 leading-relaxed scroll-mt-24">
          <h2 className="text-2xl font-bold text-foreground">
            Published RTX 50 DLSS 5 benchmarks (what the numbers show)
          </h2>
          <p>
            We do not run our own GPU test bench; the table below summarizes independent NBA 2K27
            measurements from GameGPU, TweakTown, and PC Gamer. On October 16, 2026, NVIDIA shipped
            a revised DLSS 5 model (~24% smaller at ~118M parameters, claiming about half the GPU
            time and ~20% less 4K VRAM vs the September model), and PC Gamer measured roughly 25%
            higher 1440p FPS on an RTX Spark laptop.
          </p>
          <div
            className="overflow-x-auto rounded-lg border border-border"
            tabIndex={0}
            role="region"
            aria-label="RTX 50 DLSS 5 benchmark summary"
          >
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/40 text-left">
                <tr>
                  <th className="p-3 font-semibold">GPU</th>
                  <th className="p-3 font-semibold">Conditions</th>
                  <th className="p-3 font-semibold">Measured result</th>
                  <th className="p-3 font-semibold">Source &amp; model</th>
                </tr>
              </thead>
              <tbody>
                {ALL_BENCHMARKS.map((row) => (
                  <tr key={row.id} className="border-t border-border align-top">
                    <td className="p-3 font-medium whitespace-nowrap">{row.gpu}</td>
                    <td className="p-3">{row.settings}</td>
                    <td className="p-3">{row.result}</td>
                    <td className="p-3">
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        {row.source}
                      </a>
                      <span className="block text-xs text-muted-foreground">
                        {BENCHMARK_MODEL_LABELS[row.model]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            Compare numbers only within the same publication; each outlet used different scenes,
            cameras, and quality presets.
          </p>
        </section>

        <section className="mb-10 space-y-4">
          <h2 className="text-2xl font-bold">What you need to turn DLSS 5 on today</h2>
          <p className="text-sm text-foreground/80 leading-relaxed">
            Having an RTX 50 card is step one. You also need an up-to-date Game Ready Driver
            (621.47 WHQL lists both Windows 10 64-bit and Windows 11; each game still sets its own
            Windows requirement), and one of the four games with an official live DLSS 5 patch. For full in-game menu paths and
            greyed-out fixes, open the{" "}
            <Link href="/dlss-5-download" className="text-blue-400 hover:underline">
              DLSS 5 setup and driver guide
            </Link>
            .
          </p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[540px] text-sm">
              <thead className="bg-muted/40 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold">Live DLSS 5 game</th>
                  <th className="px-4 py-3 font-semibold">Live since</th>
                  <th className="px-4 py-3 font-semibold">Minimum Game Ready Driver</th>
                </tr>
              </thead>
              <tbody>
                {liveGames.map((item, idx) => (
                  <tr
                    key={item.game}
                    className={`border-t border-border/50 ${idx % 2 ? "bg-muted/15" : ""}`}
                  >
                    <td className="px-4 py-3 font-medium">
                      <Link href={item.href} className="text-blue-400 hover:underline">
                        {item.game}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{item.date}</td>
                    <td className="px-4 py-3 text-muted-foreground">{item.driver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 rounded-xl border border-blue-500/30 bg-blue-500/5 p-5 sm:p-6">
          <h2 className="text-xl font-bold mb-2">Check your exact GPU in the interactive tool</h2>
          <p className="text-sm text-foreground/80 leading-relaxed mb-4">
            Still weighing an RTX 5060, 5070, or 5080 against the card already in your PC? Open the
            interactive DLSS 5 Checker on the homepage to search any desktop or laptop GPU in
            seconds.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Open the DLSS 5 GPU Checker →
          </Link>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Related checks</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/dlss-5-supported-cards"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">All DLSS 5 supported cards</div>
              <p className="text-sm text-muted-foreground">
                Compare RTX 50 alongside RTX 40, RTX 30, RTX 20, GTX, AMD, and Intel.
              </p>
            </Link>
            <Link
              href="/dlss-5-rtx-40-series"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">RTX 40 Series DLSS 5 status</div>
              <p className="text-sm text-muted-foreground">
                Why RTX 40 is still planned with no date, and when upgrading makes sense.
              </p>
            </Link>
            <Link
              href="/dlss-5-rtx-30-series"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">RTX 30 &amp; RTX 20 status</div>
              <p className="text-sm text-muted-foreground">
                Why older RTX generations stay unsupported and what features they keep.
              </p>
            </Link>
            <Link
              href="/dlss-5-system-requirements"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 system requirements</div>
              <p className="text-sm text-muted-foreground">
                Drivers, Windows support, GeForce NOW cloud rigs, and full FPS impact notes.
              </p>
            </Link>
            <Link
              href="/dlss-5-games"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 games list</div>
              <p className="text-sm text-muted-foreground">
                Track all four live titles plus announced upcoming patches.
              </p>
            </Link>
            <Link
              href="/dlss-supported-cards"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Compare two GPUs side by side</div>
              <p className="text-sm text-muted-foreground">
                See every DLSS feature gained when upgrading from RTX 30/40 to RTX 50.
              </p>
            </Link>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <div key={item.question}>
                <h3 className="font-semibold mb-1">{item.question}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-xl font-bold text-foreground mb-3">Sources and limits</h2>
          <p>
            Hardware eligibility follows NVIDIA&apos;s public{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/technologies/dlss/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              DLSS hardware table
            </a>{" "}
            and{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              DLSS 5 launch announcement
            </a>
            . Performance figures cite published independent tests from GameGPU, TweakTown, and PC
            Gamer; real-world results vary by game update, driver version, CPU, and laptop power
            limits.
          </p>
        </section>
        <ArticleTrustBlock reviewedAt="2026-12-02" />
      </main>
    </>
  );
}
