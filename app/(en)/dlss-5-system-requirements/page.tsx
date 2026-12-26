import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { OG_IMAGE_EN } from "@/lib/og-image";
import { ALL_BENCHMARKS, BENCHMARK_MODEL_LABELS } from "@/lib/benchmarks";

export const metadata: Metadata = {
  title: "DLSS 5 System Requirements: RTX 50, Driver, and Game Support",
  description:
    "Looking for DLSS 5 system requirements? See RTX 50 support, the NBA 2K27 616.64 WHQL driver, RTX 40 planned status, and local vs GeForce NOW support.",
  alternates: {
    canonical: "/dlss-5-system-requirements",
    languages: {
      en: "https://www.dlss5.net/dlss-5-system-requirements",
      "pt-BR": "https://www.dlss5.net/pt/dlss-5-requisitos",
    },
  },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 System Requirements: RTX 50, Driver, and Game Support",
    description:
      "Looking for DLSS 5 system requirements? See RTX 50 support, the NBA 2K27 616.64 WHQL driver, RTX 40 planned status, and local vs GeForce NOW support.",
    type: "article",
    url: "https://www.dlss5.net/dlss-5-system-requirements",
  },
  twitter: {
    card: "summary_large_image",
    title: "DLSS 5 System Requirements: RTX 50, Driver, and Game Support",
    description:
      "Looking for DLSS 5 system requirements? See RTX 50 support, the NBA 2K27 616.64 WHQL driver, RTX 40 planned status, and local vs GeForce NOW support.",
  },
};

const faqItems = [
  {
    question: "What are the DLSS 5 system requirements?",
    answer:
      "For local play today, DLSS 5 Neural Rendering requires a GeForce RTX 50 desktop or laptop GPU or an RTX Spark laptop, one of the eight supported games (NBA 2K27, Hogwarts Legacy, War Thunder, Where Winds Meet, Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally or Assetto Corsa EVO), and a recent Game Ready Driver. 621.24 WHQL or newer covers the four games on NVIDIA's list; no minimum is published for the others. NVIDIA confirms RTX Spark for its four listed games only.",
  },
  {
    question: "How much FPS does DLSS 5 cost?",
    answer:
      "With the September launch model, independent tests of NBA 2K27 measured roughly 50–73% lower frame rates depending on the scene with Neural Rendering on and frame generation off, for example 162 to 68 FPS on an RTX 5090 at 4K in GameGPU's test. NVIDIA says the October model is up to 1.4x faster, and PC Gamer measured about 25% at 1440p on an RTX Spark laptop.",
  },
  {
    question: "Will RTX 40 support DLSS 5?",
    answer:
      "RTX 40 support is planned, but it is not available yet and has no public release date. RTX 40 cards still support current DLSS features.",
  },
  {
    question: "Can RTX 30, RTX 20, GTX, AMD, or Intel cards run DLSS 5?",
    answer:
      "RTX 30 and RTX 20 cards have no current official DLSS 5 support. GTX, AMD, and Intel GPUs do not run local DLSS because DLSS requires NVIDIA RTX hardware.",
  },
];

export default function Dlss5SystemRequirementsPage() {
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <span>DLSS 5 system requirements</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          DLSS 5 System Requirements: What You Need Now
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          The short version: you need a GeForce RTX 50 desktop or laptop GPU or an RTX Spark laptop, one of eight supported games, and Game Ready Driver 621.24 WHQL or newer. NVIDIA confirms RTX Spark for four of the eight. RTX 40 is planned, not available yet, and has no date as of December 22, 2026.
        </p>

        <section className="mb-10 rounded-lg border border-border p-5">
          <h2 className="text-2xl font-bold mb-4">Check all three before enabling DLSS 5</h2>
          <ol className="list-decimal pl-5 space-y-4 text-foreground/80 leading-relaxed">
            <li><strong>GPU:</strong> confirm a GeForce RTX 50 desktop or laptop GPU in the NVIDIA App. On a laptop with integrated graphics, check which GPU the game uses. Compare your model with the <Link href="/dlss-5-supported-cards" className="text-blue-400 hover:underline">supported-card matrix</Link>.</li>
            <li><strong>Game:</strong> update a game that has DLSS 5, such as NBA 2K27, Hogwarts Legacy, War Thunder or Where Winds Meet, through your game launcher. An announcement alone does not confirm a playable NR setting; check the <Link href="/dlss-5-games" className="text-blue-400 hover:underline">live and upcoming games list</Link>.</li>
            <li><strong>Driver:</strong> NBA 2K27 needs 616.64 WHQL, Hogwarts Legacy and War Thunder 621.14, and Where Winds Meet 621.24. Any newer driver works too. The Metro Redux and Assetto Corsa games have no published minimum, so use the latest one. Install a current compatible Game Ready Driver from NVIDIA, then restart if prompted. Use the <Link href="/dlss-5-download" className="text-blue-400 hover:underline">official download and setup guide</Link> for the download routes.</li>
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            Also meet the game publisher&apos;s CPU, RAM, storage, and Windows requirements.
            NVIDIA&apos;s driver page lists Windows 10 64-bit and Windows 11 for Game Ready 621.47
            WHQL (December 1, 2026); a driver that installs on Windows 10 does not mean every game
            supports DLSS 5 there.
            DLSS 5 eligibility is not a complete PC specification or a guarantee of a target frame rate.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">Confirmed requirement today</h2>
          <p>
            NVIDIA has confirmed <strong>RTX 50 family support</strong> for DLSS 5 Neural
            Rendering in all eight live games, including desktop and laptop RTX 50 GPUs. In NBA 2K27, NVIDIA points players to the 616.64 WHQL Game Ready Driver and the in-game{" "}
            <strong>Features &gt; Video Settings &gt; DLSS Neural Rendering</strong> option.
          </p>
          <p>
            What still varies is game support. Each game has its own menu path and driver, and announced games such as Starfield or Atomic Heart: The CUBE do not have DLSS 5 yet. GeForce NOW
            is also separate from local play because NVIDIA supplies the cloud GPU.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">How to think about each GPU generation</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-4">
              <h3 className="font-semibold text-green-400 mb-2">RTX 50</h3>
              <p className="text-sm">
                Confirmed family for local DLSS 5 in all eight live games, including desktop and laptop RTX 50 cards.{" "}
                <Link href="/dlss-5-rtx-50-series" className="text-blue-400 hover:underline">
                  Compare RTX 5060, 5060 Ti, 5070, and 5080 VRAM tiers
                </Link>
                .
              </p>
            </div>
            <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">RTX 40</h3>
              <p className="text-sm">
                Planned, but not available yet. Good current DLSS cards, but no public
                RTX 40 DLSS 5 date or player setup path.
              </p>
            </div>
            <div className="rounded-lg border border-orange-500/30 bg-orange-500/5 p-4">
              <h3 className="font-semibold text-orange-400 mb-2">RTX 30 / RTX 20</h3>
              <p className="text-sm">
                No current official DLSS 5 support. They keep existing DLSS features such
                as Super Resolution and Ray Reconstruction where games support them.
              </p>
            </div>
            <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
              <h3 className="font-semibold text-red-400 mb-2">GTX / non-RTX</h3>
              <p className="text-sm">
                No DLSS support. GTX cards do not meet the baseline hardware requirement
                for any version of DLSS.
              </p>
            </div>
          </div>
          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
            placement="en-requirements-guide"
            locale="en"
            heading="Meeting DLSS 5 hardware requirements: RTX 50 cards or GeForce NOW Ultimate"
          />
        </section>

        <section id="benchmarks" className="mb-10 space-y-4 text-foreground/80 leading-relaxed scroll-mt-24">
          <h2 className="text-2xl font-bold text-foreground">What DLSS 5 costs: published test results</h2>
          <p>
            &quot;Supported&quot; does not mean &quot;free&quot;. We have not benchmarked DLSS 5
            ourselves, so this table collects the independent NBA 2K27 measurements we could
            find, with the conditions each outlet used. Most were made with the September
            launch model, before NVIDIA&apos;s faster October update.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label="DLSS 5 benchmark summary">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/40 text-left">
                <tr>
                  <th className="p-3 font-semibold">GPU</th>
                  <th className="p-3 font-semibold">Test conditions</th>
                  <th className="p-3 font-semibold">Result</th>
                  <th className="p-3 font-semibold">Source and model</th>
                </tr>
              </thead>
              <tbody>
                {ALL_BENCHMARKS.map((row) => (
                  <tr key={row.id} className="border-t border-border align-top">
                    <td className="p-3 font-medium whitespace-nowrap">{row.gpu}</td>
                    <td className="p-3">{row.settings}</td>
                    <td className="p-3">{row.result}</td>
                    <td className="p-3">
                      <a href={row.url} className="text-blue-400 hover:underline">{row.source}</a>
                      <span className="block text-xs text-muted-foreground">{BENCHMARK_MODEL_LABELS[row.model]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-semibold text-foreground">How to read these numbers</h3>
          <p>
            <strong>The launch model roughly halved the rendered frame rate.</strong> Across
            the three outlets, turning Neural Rendering on with frame generation off cost
            between about 50% and 73%, depending on the scene. That is a much bigger cost than Super Resolution or
            Ray Reconstruction, and it is why the effect is easiest to justify on an RTX 5070
            or faster at 1440p, or with Super Resolution doing more of the work at 4K.
          </p>
          <p>
            <strong>NVIDIA&apos;s headline FPS figures include 6X frame generation.</strong>{" "}
            NVIDIA&apos;s NBA 2K27 chart shows numbers such as 370 FPS for an RTX 5090 at 4K
            and 261 FPS for an RTX 5070 at 1440p, with DLSS 4.5 Super Resolution and 6X
            Multi Frame Generation on.{" "}
            <a href="https://www.techspot.com/article/3169-nvidia-dlss-5-release/" className="text-blue-400 hover:underline">TechSpot worked out</a>{" "}
            that the RTX 5080&apos;s 4K figure of about 233 FPS implies only about 39 rendered
            frames per second; the rest are generated. Input response
            follows the rendered rate, not the displayed one.
          </p>
          <p>
            <strong>The October model narrows the gap but does not remove it.</strong> NVIDIA
            claims up to 1.4x higher frame rates with Neural Rendering on, and the one
            independent check we found measured about 25%. Applied to the launch numbers, an
            RTX 5090 at 4K would still land well below its Neural-Rendering-off frame rate. Treat
            this as an estimate until full retests of the October model are published; we will
            add them to this table.
          </p>
          <p className="text-sm text-muted-foreground">
            Results vary with scene, camera, driver, and game build, and outlets did not all
            use the same settings, so compare rows only within the same source.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">Can I use DLSS 5 without an RTX 50 PC?</h2>
          <p>
            GeForce NOW runs the game on a remote GPU. NVIDIA documents DLSS 5 in NBA 2K27
            for Ultimate members using RTX 5080-powered rigs in NVIDIA-operated regions.
            Confirm your region, membership, game availability, and assigned rig before
            subscribing for this feature. Partner-operated services may have different offerings.
          </p>
          <p>
            Your local AMD GPU, older RTX card, or Mac receives the video stream; it does not
            gain local Neural Rendering support. See the <Link href="/dlss-5-amd" className="text-blue-400 hover:underline">AMD and cloud compatibility guide</Link> for this distinction.
          </p>
          <h2 className="text-2xl font-bold text-foreground">All requirements met, but the option is missing?</h2>
          <p>
            Open NBA 2K27&apos;s Main Menu, then Features → Video Settings. Look for
            <strong> DLSS Neural Rendering</strong>, which is separate from Super Resolution
            and Frame Generation. The <Link href="/games/nba-2k27-dlss-5" className="text-blue-400 hover:underline">NBA 2K27 settings and troubleshooting guide</Link> covers missing options and the F9 toggle.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Recommended next checks</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/dlss-5-rtx-40-series"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Will RTX 40 support DLSS 5?</div>
              <p className="text-sm text-muted-foreground">
                Better page for RTX 4090, 4080, 4070, and 4060 owners.
              </p>
            </Link>
            <Link
              href="/dlss-5-supported-cards"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">All supported cards</div>
              <p className="text-sm text-muted-foreground">
                Full status table grouped by confirmed, planned, unsupported, and no-DLSS.
              </p>
            </Link>
            <Link
              href="/dlss-5-games"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 games list</div>
              <p className="text-sm text-muted-foreground">
                NBA 2K27 verification, announced titles, and support caveats.
              </p>
            </Link>
            <Link
              href="/dlss-5-evidence-tracker"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">Evidence tracker</div>
              <p className="text-sm text-muted-foreground">
                A claim-by-claim source table for what is confirmed, planned, and unsupported.
              </p>
            </Link>
            <Link
              href="/dlss-5-vs-dlss-4-5"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 vs DLSS 4.5</div>
              <p className="text-sm text-muted-foreground">
                Compare image reconstruction, frame generation, and Neural Rendering.
              </p>
            </Link>
            <Link
              href="/dlss-5-price"
              className="rounded-lg border border-border p-4 hover:border-blue-400 transition-colors"
            >
              <div className="font-semibold mb-1">DLSS 5 price &amp; real cost</div>
              <p className="text-sm text-muted-foreground">
                Is DLSS 5 free? Compare $19.99/mo GeForce NOW Ultimate vs RTX 50 MSRP tiers.
              </p>
            </Link>
          </div>
        </section>

        <section className="mb-10 text-sm text-muted-foreground leading-relaxed">
          <h2 className="text-xl font-bold text-foreground mb-3">Sources and limits</h2>
          <p>
            Sources:{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/"
              className="text-blue-400 hover:underline"
            >
              NVIDIA DLSS 5 announcement
            </a>{" "}
            and{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/technologies/dlss/"
              className="text-blue-400 hover:underline"
            >
              NVIDIA DLSS supported hardware
            </a>
            ,{" "}
            <a
              href="https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/"
              className="text-blue-400 hover:underline"
            >
              NVIDIA&apos;s NBA 2K27 616.64 WHQL driver note
            </a>
            , and{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/"
              className="text-blue-400 hover:underline"
            >
              NVIDIA&apos;s RTX 40 support plan update
            </a>
            ; <a href="https://support.nba2k.com/hc/en-us/articles/55077998389267-NBA-2K27-NVIDIA-DLSS-5" className="text-blue-400 hover:underline">2K&apos;s setup instructions</a>; and <a href="https://blogs.nvidia.com/blog/geforce-now-thursday-september-2026-games-list/" className="text-blue-400 hover:underline">NVIDIA&apos;s GeForce NOW availability notice</a>. Requirements may change with later releases.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
          <div className="space-y-5">
            {faqItems.map((item) => (
              <div key={item.question}>
                <h3 className="font-semibold mb-1">{item.question}</h3>
                <p className="text-sm text-foreground/80">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border border-border rounded-lg p-5 text-center">
          <p className="text-sm text-muted-foreground mb-3">
            Want to check a specific card instead of a whole requirement summary?
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-md transition-colors"
          >
            ← Back to GPU Checker
          </Link>
        </div>
        <ArticleTrustBlock reviewedAt="2026-12-22" />
      </main>
    </>
  );
}
