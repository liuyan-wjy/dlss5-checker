import type { Metadata } from "next";
import Link from "next/link";
import GPUChecker from "@/components/GPUChecker";
import SupportedGPUsTable from "@/components/SupportedGPUsTable";
import ComparisonTable from "@/components/ComparisonTable";
import FAQSection, { faqs } from "@/components/FAQSection";
import AdSlot from "@/components/AdSlot";
import { OG_IMAGE_EN } from "@/lib/og-image";

const HOME_DESCRIPTION =
  "Check if your GPU supports DLSS 5. RTX 50 and RTX Spark work now in 4 games; RTX 40 is planned with no date; RTX 30, RTX 20, GTX, AMD and Intel are not supported.";

export const metadata: Metadata = {
  description: HOME_DESCRIPTION,
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 GPU Compatibility Checker",
    description:
      "Check DLSS 5 GPU support with an evidence-based tracker for RTX 50, RTX 40, RTX 30, GTX, AMD, and Intel cards.",
    type: "website",
    locale: "en_US",
    url: "https://www.dlss5.net",
  },
  twitter: {
    card: "summary_large_image",
    title: "DLSS 5 GPU Compatibility Checker",
    description: "Check confirmed, planned, unsupported, and no-DLSS status for DLSS 5.",
  },
};

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "DLSS 5 GPU Compatibility Checker",
    url: "https://www.dlss5.net",
    description:
      "Check DLSS 5 GPU support with an evidence-based tracker for RTX 50, RTX 40, RTX 30, GTX, AMD, and Intel cards. See confirmed, planned, unsupported, and no-DLSS status.",
    applicationCategory: "UtilityApplication",
    applicationSubCategory: "GPU compatibility checker",
    operatingSystem: "Any",
    inLanguage: "en",
    isAccessibleForFree: true,
    featureList: [
      "DLSS 5 supported cards status",
      "RTX 50, RTX 40, RTX 30, GTX, AMD, and Intel GPU checks",
      "Current DLSS 4 and DLSS 4.5 feature notes",
      "GPU-specific setup advice and support sources",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <main>
        {/* ===== HERO SECTION ===== */}
        <section className="bg-gradient-to-b from-background via-background to-muted/20 px-4 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto w-full text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              DLSS 5 · Live in 4 games: NBA 2K27, Hogwarts Legacy, War Thunder &amp; Where Winds Meet
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
              DLSS 5 Supported Cards &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                GPU Checker
              </span>
            </h1>

            <p className="text-muted-foreground text-lg sm:text-xl mb-8 max-w-xl mx-auto">
              Check which NVIDIA cards support DLSS 5 Neural Rendering now,
              see RTX 40 planned status, and find out what you can enable in your games.
            </p>

            {/* Tool -- main interactive area */}
            <GPUChecker />

            <div className="mt-6 rounded-lg border border-border bg-background/70 p-4 text-left text-sm leading-relaxed">
              <p className="font-semibold">Example: RTX 5060 Ti · sources checked November 26, 2026</p>
              <p className="mt-1 text-muted-foreground">
                NVIDIA confirms DLSS 5 for RTX 50 GPUs, including this model, across NBA 2K27,
                Hogwarts Legacy, War Thunder, and Where Winds Meet. RTX 5060 Ti comes in 8GB
                and 16GB versions: check which one you own before comparing game tests at the
                same resolution and settings.
              </p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <a href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/" className="text-blue-400 hover:underline">NVIDIA DLSS 5 launch ↗</a>
                <a href="https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5060-family/" className="text-blue-400 hover:underline">RTX 5060 Ti memory specs ↗</a>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Popular checks:</span>
              <Link
                href="/dlss-5-supported-cards"
                className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400 transition-colors"
              >
                DLSS 5 supported cards list
              </Link>
              <Link
                href="/dlss-5-games"
                className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400 transition-colors"
              >
                DLSS 5 games
              </Link>
              <Link
                href="/dlss-5-evidence-tracker"
                className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400 transition-colors"
              >
                Evidence tracker
              </Link>
              <Link href="/dlss-5-download" className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400">DLSS 5 download &amp; setup</Link>
              <Link href="/dlss-5-amd" className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400">DLSS 5 on AMD</Link>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Most searched cards:</span>
              {[
                { href: "/dlss-5-supported-cards#rtx-3060", label: "RTX 3060" },
                { href: "/dlss-5-supported-cards#rtx-3070", label: "RTX 3070 / 3080" },
                { href: "/dlss-5-supported-cards#rtx-4060", label: "RTX 4060" },
                { href: "/dlss-5-supported-cards#rtx-4070", label: "RTX 4070" },
                { href: "/dlss-5-supported-cards#rtx-4090", label: "RTX 4090" },
                { href: "/dlss-5-supported-cards#rtx-5070", label: "RTX 5070" },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-2 hover:border-blue-400 hover:text-blue-400"
                >
                  {card.label}
                </Link>
              ))}
            </div>

            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 text-sm text-muted-foreground">
              <span>Also in:</span>
              <Link href="/pt/dlss-5-quais-placas" hrefLang="pt-BR" lang="pt-BR" className="inline-flex min-h-11 items-center hover:text-foreground">Português</Link>
              <Link href="/es/dlss-5-tarjetas-graficas" hrefLang="es" lang="es" className="inline-flex min-h-11 items-center hover:text-foreground">Español</Link>
              <Link href="/de/dlss-5-grafikkarten" hrefLang="de" lang="de" className="inline-flex min-h-11 items-center hover:text-foreground">Deutsch</Link>
              <Link href="/fr/dlss-5-cartes-compatibles" hrefLang="fr" lang="fr" className="inline-flex min-h-11 items-center hover:text-foreground">Français</Link>
              <Link href="/ko/dlss-5-supported-cards" hrefLang="ko" lang="ko" className="inline-flex min-h-11 items-center hover:text-foreground">한국어</Link>
            </p>
          </div>
        </section>

        {/* ===== CONTENT SECTIONS ===== */}
        <div className="max-w-4xl mx-auto px-4 pb-16 space-y-16">

        {/* What is DLSS 5 */}
        <section id="what-is-dlss-5">
          <h2 className="text-3xl font-bold mb-4">What is DLSS 5?</h2>
          <div className="space-y-4 text-foreground/80 leading-relaxed">
            <p>
              <strong>DLSS 5</strong> is NVIDIA&apos;s next-generation AI rendering technology,
              first announced by Jensen Huang at GTC on March 16, 2026 and launched in
              NBA 2K27 on September 3, 2026 Pacific time. Unlike Super Resolution or Frame
              Generation, DLSS 5 Neural Rendering is about <strong>visual fidelity</strong>:
              it improves the final rendered image with game-aware AI.
            </p>
            <p>
              The core feature is <strong>3D-guided Neural Rendering</strong>. NVIDIA says it
              uses source color and motion data from the game, then applies a real-time model
              at the final rendering stage. In NBA 2K27 it is separate from Super Resolution
              and Frame Generation: players enable the game&apos;s DLSS Neural Rendering option,
              while the other DLSS performance settings remain their own choices.
            </p>
            <p>
              DLSS 5 is <strong>available now</strong> in four games (NBA 2K27, Hogwarts Legacy,
              War Thunder, and Where Winds Meet) for RTX 50 desktop and laptop GPUs and RTX Spark
              laptops. NVIDIA&apos;s launch article says the shipping path runs on a single
              supported GPU. RTX 40 is in NVIDIA&apos;s follow-up support plan, but there is no
              public date or player setting for RTX 40 yet. Other announced games should stay
              in an announced or pending state until their own patch notes are public.
            </p>
            <p>
              <strong>Latest update (November 2026):</strong> Where Winds Meet became the fourth
              live DLSS 5 game on November 23 (<Link href="/games/where-winds-meet-dlss-5" className="text-blue-400 hover:underline">Where Winds Meet guide</Link>),
              after Hogwarts Legacy on November 5 (<Link href="/games/hogwarts-legacy-dlss-5" className="text-blue-400 hover:underline">setup guide</Link>)
              and War Thunder on November 12. All of them run the faster model NVIDIA first shipped
              in NBA 2K27 on October 16, which NVIDIA says needs about half the GPU time of the launch
              model. RTX 40 still has no date. See the <Link href="/dlss-5-release-date" className="text-blue-400 hover:underline">DLSS 5 release date timeline</Link>{" "}
              for sources, the{" "}
              <Link href="/dlss-5-download" className="text-blue-400 hover:underline">DLSS 5 download and driver setup guide</Link>{" "}
              for official drivers (no standalone installer exists), and the{" "}
              <Link href="/dlss-5-system-requirements" className="text-blue-400 hover:underline">DLSS 5 system requirements</Link>{" "}
              for the driver and Windows version you need.
            </p>
            <p>
              <strong>What else is available today:</strong> RTX 50 GPUs also keep the current
              DLSS stack, including Super Resolution, Multi Frame Generation, Ray Reconstruction,
              DLAA, and Reflex where games support them. RTX 40 keeps Frame Generation and the
              older DLSS feature set; RTX 20 and RTX 30 keep Super Resolution and other supported
              non-MFG features. GeForce NOW is separate from local support because NVIDIA runs
              the server GPU in the cloud.
            </p>
          </div>
        </section>

        <AdSlot slot="content-mid" />

        <section id="supported-gpus">
          <h2 className="text-3xl font-bold mb-2">DLSS 5 Supported Cards &amp; GPU Compatibility</h2>
          <p className="text-muted-foreground mb-6">
            DLSS 5 Neural Rendering status is tracked as confirmed, planned, unsupported,
            or no local DLSS. Current DLSS 4/4.5 features are shown for reference.
          </p>
          <SupportedGPUsTable />
        </section>

        {/* DLSS Comparison */}
        <section id="dlss5-vs-dlss4">
          <h2 className="text-3xl font-bold mb-2">DLSS 3 vs 4 vs 4.5 vs 5</h2>
          <p className="text-muted-foreground mb-6">
            How each DLSS generation compares. MFG is a DLSS 4 feature. Neural Rendering is the DLSS 5 feature.
          </p>
          <ComparisonTable />
        </section>

        <AdSlot slot="content-mid" />

        {/* FAQ */}
        <section id="faq">
          <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          <FAQSection />
        </section>
        </div>
      </main>

    </>
  );
}
