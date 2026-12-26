---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/dlss-5-rtx-40-series
source_file: app/(en)/dlss-5-rtx-40-series/page.tsx
sha256_prefix: ee2543c8d832
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { ALL_GPUS, type GPU } from "@/lib/gpu-search";
import { OG_IMAGE_EN } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "DLSS 5 on RTX 40 Series: Planned, Not Available Yet",
  description:
    "See RTX 40 DLSS 5 planned status, why it is not available yet, and what RTX 4090, RTX 4080, RTX 4070, and RTX 4060 cards can already do with DLSS.",
  alternates: {
    canonical: "/dlss-5-rtx-40-series",
  },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 on RTX 40 Series: Planned, Not Available Yet",
    description:
      "See RTX 40 DLSS 5 planned status, why it is not available yet, and what RTX 4090, RTX 4080, RTX 4070, and RTX 4060 cards can already do with DLSS.",
    type: "article",
    url: "https://www.dlss5.net/dlss-5-rtx-40-series",
  },
  twitter: {
    card: "summary_large_image",
    title: "DLSS 5 on RTX 40 Series: Planned, Not Available Yet",
    description:
      "See RTX 40 DLSS 5 planned status, why it is not available yet, and what RTX 4090, RTX 4080, RTX 4070, and RTX 4060 cards can already do with DLSS.",
  },
};

const rtx40Cards = ALL_GPUS.filter((gpu) => gpu.series === "RTX 40");
const PAGE_URL = "https://www.dlss5.net/dlss-5-rtx-40-series";
const NVIDIA_RTX40_PLAN =
  "https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/";

const faqItems = [
  {
    question: "Will DLSS 5 be on RTX 40 series?",
    answer:
      "NVIDIA has said RTX 40 support is planned after RTX 50 optimization, but as of December 22, 2026 it is not available and has no public release date. All four live DLSS 5 games (NBA 2K27, Hogwarts Legacy, War Thunder and Where Winds Meet) list RTX 50, RTX Spark, and GeForce NOW only. RTX 40 cards still support current features such as Frame Generation, Super Resolution, Ray Reconstruction, and DLAA.",
  },
  {
    question: "Does RTX 4090 support DLSS 5?",
    answer:
      "Not yet. The RTX 4090 is in the planned RTX 40 group with no public date. Raw performance is not the blocker; NVIDIA has not released the RTX 40 version. Today it supports Frame Generation (2X), Super Resolution, Ray Reconstruction, and DLAA.",
  },
  {
    question: "Does RTX 4080 or RTX 4080 SUPER support DLSS 5?",
    answer:
      "Not yet. Both are in the planned RTX 40 group without a date, and the SUPER variant does not get it earlier. They keep Frame Generation (2X), Super Resolution, Ray Reconstruction, and DLAA in supported games.",
  },
  {
    question: "Does RTX 4070 support DLSS 5?",
    answer:
      "RTX 4070 is in the planned RTX 40 bucket, not the currently supported bucket. It currently supports DLSS Frame Generation, Super Resolution, Ray Reconstruction, and DLAA.",
  },
  {
    question: "Does RTX 4060 or RTX 4060 Ti support DLSS 5?",
    answer:
      "Neither is in the current official local DLSS 5 support group. The RTX 40 plan has no public release date; an RTX 4060 Ti with more VRAM does not gain DLSS 5 through memory capacity alone. Keep using the supported Super Resolution, Frame Generation, and Ray Reconstruction options in your games.",
  },
  {
    question: "What about RTX 4070 Ti, RTX 4070 SUPER, and RTX 4070 Ti SUPER?",
    answer:
      "These are still RTX 40 Series GPUs. Ti and SUPER variants do not change the current planned-but-unavailable status for local DLSS 5. NVIDIA's generation-level plan does not establish a separate rollout date or final per-model requirements for any of them.",
  },
  {
    question: "Will RTX 40 laptops get DLSS 5?",
    answer:
      "An RTX 4060, 4070, 4080, or 4090 Laptop GPU is not an RTX 50 Laptop GPU. Current local DLSS 5 support does not include these RTX 40 laptops. The future RTX 40 plan is not a published laptop rollout schedule; wait for explicit mobile GPU and game requirements before expecting support.",
  },
  {
    question: "Can a new driver or GeForce NOW unlock DLSS 5 on my RTX 40?",
    answer:
      "A driver alone does not make an unsupported local GPU eligible. A qualifying GeForce NOW session can run the game on supported cloud hardware, but that does not enable local RTX 40 Neural Rendering. Check the cloud service tier, region, and assigned rig separately.",
  },
  {
    question: "Should RTX 40 owners upgrade only for DLSS 5?",
    answer:
      "If DLSS 5 is the only reason to upgrade, wait for NVIDIA's RTX 40 release details. RTX 40 cards are still strong for current DLSS features.",
  },
];

function CardName({ gpu }: { gpu: GPU }) {
  return <span>{gpu.name}</span>;
}

export default function Dlss5Rtx40SeriesPage() {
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
        name: "RTX 40 Series DLSS 5 Status",
        item: PAGE_URL,
      },
    ],
  };
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "DLSS 5 on RTX 40 Series",
    url: PAGE_URL,
    inLanguage: "en",
    dateModified: "2026-12-22",
    isPartOf: {
      "@type": "WebSite",
      name: "DLSS 5 Checker",
      url: "https://www.dlss5.net",
    },
    about: [
      "DLSS 5 RTX 40 series support",
      "RTX 4090 DLSS 5",
      "RTX 4080 DLSS 5",
      "RTX 4070 DLSS 5",
    ],
  };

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <span>RTX 40 series</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-blue-400 mb-3">Last checked December 22, 2026</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            DLSS 5 on RTX 40 Series: Planned, Not Available Yet
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The honest answer is: planned, but not available yet. RTX 40 cards are
            excellent current DLSS cards, but DLSS 5 Neural Rendering is only live for
            RTX 50 desktop and laptop GPUs and RTX Spark, in NBA 2K27, Hogwarts Legacy,
            War Thunder and Where Winds Meet. None of NVIDIA&apos;s updates so far, including
            the faster October model, added RTX 40.
          </p>
        </header>

        <section className="mb-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-5">
            <h2 className="text-xl font-bold mb-2">What is known</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              RTX 40 supports DLSS Frame Generation, Super Resolution, Ray Reconstruction,
              and DLAA in supported games. NVIDIA has also said RTX 40 DLSS 5 support is
              planned after RTX 50 optimization.
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h2 className="text-xl font-bold mb-2">What is still open</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              RTX 40 does not have a public DLSS 5 player release date, driver path, or
              in-game setting yet. That is why this site labels RTX 40 as planned rather
              than confirmed.
            </p>
          </div>
        </section>

        <UpdateAlertForm
          defaultTopics={["rtx40"]}
          sourcePage="/dlss-5-rtx-40-series"
          heading="Get notified the day NVIDIA announces RTX 40 DLSS 5"
          description="We send one concise email only when NVIDIA publishes an official RTX 40 release date or driver path—no rumors, no marketing newsletters."
        />

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">What the October update means for RTX 40</h2>
          <p>
            On October 16, 2026, NVIDIA shipped a revised DLSS 5 model in NBA 2K27. NVIDIA
            says it needs about half the GPU time of the September model, is about 24%
            smaller (around 118 million parameters), and uses about 20% less VRAM at 4K. The
            update went to RTX 50 GPUs, RTX Spark laptops, and GeForce NOW. Hogwarts Legacy,
            which went live on November 5, War Thunder (November 12), and Where Winds Meet
            (November 23) use the same hardware list.
            RTX 40 is not on it.
          </p>
          <p>
            NVIDIA&apos;s earlier explanation was that RTX 40 support would follow once the
            RTX 50 version was better tuned. A model that is cheaper to run is the kind of
            change that could make an RTX 40 version practical, especially for 8GB cards
            such as the RTX 4060. That is our reading of the situation, not something NVIDIA
            has said. NVIDIA has not tied the October model to RTX 40 or given a date, so
            the status on this page stays &quot;planned&quot;.
          </p>
          <p>
            One practical item for RTX 40 owners: NVIDIA&apos;s current Game Ready Driver
            (621.47 WHQL, December 1, 2026) still lists Windows 10 64-bit and Windows 11. If RTX
            40 support arrives later in a new driver, check that driver&apos;s OS list and the
            game&apos;s own Windows requirement before relying on Windows 10.
          </p>
          <p>For community experiments, read <Link href="/dlss-5-mods" className="text-blue-400 hover:underline">what unofficial DLSS 5 mods do and the risks they carry</Link>. For the mod that adds 3X to 6X frame generation, see <Link href="/mfg-unlocker" className="text-blue-400 hover:underline">MFG Unlocker on RTX 40</Link>.</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">RTX 40 model status</h2>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
            The table records the generation-level plan, not a confirmed future per-model release.
            No driver version, date, VRAM threshold, or desktop-versus-laptop rollout is promised by this status.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold">Card</th>
                  <th className="px-4 py-3 text-left font-semibold">VRAM</th>
                  <th className="px-4 py-3 text-left font-semibold">Current DLSS support</th>
                  <th className="px-4 py-3 text-left font-semibold">DLSS 5 status</th>
                </tr>
              </thead>
              <tbody>
                {rtx40Cards.map((gpu, index) => (
                  <tr
                    key={gpu.id}
                    id={gpu.id}
                    className={`scroll-mt-24 border-b border-border/50 ${index % 2 ? "bg-muted/15" : ""}`}
                  >
                    <td className="px-4 py-3 font-medium">
                      <CardName gpu={gpu} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{gpu.vram}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Frame Generation, Super Resolution, Ray Reconstruction
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2.5 py-1 text-xs text-yellow-300">
                        Planned
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">RTX 4070 owners: what matters</h2>
          <p>
            If you searched for RTX 4070 specifically, the useful split is simple: your card
            already has the main RTX 40 DLSS stack, but it is not in the live RTX 50 DLSS 5
            group. For the new DLSS 5 visual layer, wait for RTX 40 release documentation
            before buying or selling hardware around one feature.
          </p>
          <p>
            The same logic applies across the generation. RTX 4090 and RTX 4080 have more raw
            power than RTX 4070, but their official DLSS feature class is still RTX 40, not
            RTX 50.
          </p>
        </section>

        <section className="mb-10 rounded-lg border border-border p-5">
          <h2 className="text-2xl font-bold mb-4">Upgrade guidance</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <h3 className="font-semibold mb-1">Keep RTX 40</h3>
              <p className="text-sm text-muted-foreground">
                Good choice if current Frame Generation and image-quality features already
                solve your games.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Wait</h3>
              <p className="text-sm text-muted-foreground">
                Best choice if DLSS 5 on RTX 40 is the only reason you are considering a new GPU.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Buy RTX 50</h3>
              <p className="text-sm text-muted-foreground">
                Current path if confirmed DLSS 5 compatibility matters more than price.{" "}
                <Link href="/dlss-5-rtx-50-series" className="text-blue-400 hover:underline">
                  Compare RTX 5060, 5060 Ti, 5070 &amp; 5080 DLSS 5 tiers
                </Link>
                .
              </p>
            </div>
          </div>
          <p className="mb-4 mt-4 leading-relaxed text-foreground/80">
            Waiting costs nothing. If you want DLSS 5 sooner, <Link href="/dlss-5-price" className="text-blue-400 hover:underline">compare a month of streaming with the price of an RTX 50 card</Link>.
          </p>
          <UpgradeOptionsCard
            gpu={{ id: "rtx-4070", name: "NVIDIA GeForce RTX 4070", dlss5_support: "planned" }}
            placement="rtx-40-series-guide"
          />
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Related checks</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/dlss-5-rtx-30-series"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">RTX 30 and RTX 20 status</div>
              <p className="text-sm text-muted-foreground">
                Why older cards are unsupported and what they can still turn on.
              </p>
            </Link>
            <Link
              href="/dlss-5-supported-cards"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">All supported cards</div>
              <p className="text-sm text-muted-foreground">
                Compare RTX 50, RTX 40, RTX 30, GTX, AMD, and Intel.
              </p>
            </Link>
            <Link
              href="/dlss-5-system-requirements"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">System requirements</div>
              <p className="text-sm text-muted-foreground">
                See the broader hardware picture beyond one GPU generation.
              </p>
            </Link>
            <Link
              href="/dlss-5-games"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 games list</div>
              <p className="text-sm text-muted-foreground">
                Check announced titles without mixing them up with GPU support.
              </p>
            </Link>
            <Link
              href="/dlss-5-evidence-tracker"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Evidence tracker</div>
              <p className="text-sm text-muted-foreground">
                See why RTX 40 is planned but not live yet.
              </p>
            </Link>
            <Link
              href="/dlss-5-vs-dlss-4-5"
              className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 vs DLSS 4.5</div>
              <p className="text-sm text-muted-foreground">
                Understand which current DLSS features RTX 40 already has.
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
            This page is based on NVIDIA&apos;s public{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/technologies/dlss/"
              className="text-blue-400 hover:underline"
            >
              DLSS hardware table
            </a>{" "}
            and{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/"
              className="text-blue-400 hover:underline"
            >
              DLSS 5 announcement
            </a>
            , and{" "}
            <a href={NVIDIA_RTX40_PLAN} className="text-blue-400 hover:underline">
              NVIDIA&apos;s official DLSS 5 FAQ (September 3 update)
            </a>
            . Treat the RTX 40 answer as provisional until NVIDIA publishes driver,
            setting, and release-date details for RTX 40 DLSS 5 support.
          </p>
        </section>
        <ArticleTrustBlock reviewedAt="2026-12-22" />
      </main>
    </>
  );
}
