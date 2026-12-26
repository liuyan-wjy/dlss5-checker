import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import { OG_IMAGE_EN } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "DLSS 5 Evidence Tracker: Confirmed, Planned, Unsupported [2026]",
  description:
    "Track what is confirmed, planned, unsupported, or not local DLSS for DLSS 5, including RTX 50, RTX 40, NBA 2K27, and DLSS 4.5 differences.",
  alternates: {
    canonical: "/dlss-5-evidence-tracker",
  },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 Evidence Tracker: Confirmed, Planned, Unsupported [2026]",
    description:
      "Track what is confirmed, planned, unsupported, or not local DLSS for DLSS 5, including RTX 50, RTX 40, NBA 2K27, and DLSS 4.5 differences.",
    type: "article",
    url: "https://www.dlss5.net/dlss-5-evidence-tracker",
  },
  twitter: {
    card: "summary_large_image",
    title: "DLSS 5 Evidence Tracker: Confirmed, Planned, Unsupported [2026]",
    description:
      "Track what is confirmed, planned, unsupported, or not local DLSS for DLSS 5, including RTX 50, RTX 40, NBA 2K27, and DLSS 4.5 differences.",
  },
};

const NVIDIA_DLSS5 =
  "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/";
const NVIDIA_DLSS5_ANNOUNCEMENT =
  "https://www.nvidia.com/en-us/geforce/news/dlss5-breakthrough-in-visual-fidelity-for-games/";
const NVIDIA_DLSS5_CN =
  "https://www.nvidia.cn/geforce/news/dlss-5-3d-guided-neural-rendering/";
const NVIDIA_DLSS_TECH = "https://www.nvidia.com/en-us/geforce/technologies/dlss/";
const NVIDIA_DLSS45 =
  "https://www.nvidia.com/en-us/geforce/news/dlss-4-5-super-resolution-available-now/";
const NVIDIA_NBA_DRIVER =
  "https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/";
const NVIDIA_DEVELOPER_BRIEF =
  "https://developer.nvidia.com/blog/whats-new-for-game-developers-dlss-5-with-3d-guided-neural-rendering-nvidia-ace-updates-and-new-rtx-kit-capabilities/";
const NVIDIA_RTX40_PLAN =
  "https://www.reddit.com/r/nvidia/comments/1w4bcvp/nvidia_dlss_5_available_september_3rd_dlss/?sort=new";

const NVIDIA_OCTOBER_UPDATE =
  "https://www.nvidia.com/en-us/geforce/news/dlss-5-faster-ai-model-hogwarts-legacy-rtx-spark-laptops/";
const PCGAMER_OCTOBER_TEST =
  "https://www.pcgamer.com/hardware/i-jammed-nvidias-new-dlss-5-october-update-model-into-the-rtx-spark-and-its-25-percent-faster-at-1440p/";

type Confidence = "High" | "Medium" | "Low";

const evidenceRows: {
  question: string;
  currentAnswer: string;
  evidence: string;
  sourceHref: string;
  status: string;
  confidence: Confidence;
  whatWouldChangeIt: string;
}[] = [
  {
    question: "Is DLSS 5 available to players today?",
    currentAnswer:
      "Yes, in eight games on RTX 50 desktop and laptop GPUs: NBA 2K27, Hogwarts Legacy, War Thunder, Where Winds Meet, Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally and Assetto Corsa EVO. NVIDIA confirms the first four for RTX Spark laptops too.",
    evidence: "NVIDIA DLSS 5 launch article",
    sourceHref: NVIDIA_DLSS5,
    status: "Confirmed",
    confidence: "High",
    whatWouldChangeIt: "A broader NVIDIA support matrix or another game patch note.",
  },
  {
    question: "What is the release date?",
    currentAnswer:
      "September 3, 2026 at 9 p.m. Pacific time for the first game launch. In Beijing, that is September 4, 2026 at noon.",
    evidence: "NVIDIA China launch timing",
    sourceHref: NVIDIA_DLSS5_CN,
    status: "Confirmed",
    confidence: "High",
    whatWouldChangeIt: "A corrected NVIDIA timestamp or regional launch clarification.",
  },
  {
    question: "Which GPU family is confirmed?",
    currentAnswer:
      "NVIDIA says DLSS 5 supports all GeForce RTX 50 Series desktop and laptop GPUs. RTX Spark was added in October 2026.",
    evidence: "NVIDIA DLSS 5 launch article",
    sourceHref: NVIDIA_DLSS5,
    status: "Confirmed",
    confidence: "High",
    whatWouldChangeIt: "A revised NVIDIA game note that narrows the supported RTX 50 list.",
  },
  {
    question: "Are RTX 40 cards available for DLSS 5 now?",
    currentAnswer:
      "No. NVIDIA has said RTX 40 support is planned after RTX 50 optimization, but there is no public availability date. None of the eight live games supports RTX 40. NVIDIA lists RTX 50, RTX Spark, and GeForce NOW for the four games it names.",
    evidence: "NVIDIA community update",
    sourceHref: NVIDIA_RTX40_PLAN,
    status: "Planned",
    confidence: "Medium",
    whatWouldChangeIt: "A driver note, launch article, or support table that exposes DLSS 5 on RTX 40.",
  },
  {
    question: "Are RTX 30 cards confirmed?",
    currentAnswer:
      "No. RTX 30 remains useful for Super Resolution, DLAA, and Ray Reconstruction in supported titles, but there is no current official DLSS 5 support.",
    evidence: "NVIDIA DLSS hardware table",
    sourceHref: NVIDIA_DLSS_TECH,
    status: "Unsupported for DLSS 5 today",
    confidence: "Medium",
    whatWouldChangeIt: "A launch document that names RTX 30 cards for the neural rendering feature.",
  },
  {
    question: "Are the named games final launch support?",
    currentAnswer:
      "NBA 2K27 and Hogwarts Legacy (live since November 5, 2026) are verified. War Thunder joined on November 12 and Where Winds Meet on November 23. NVIDIA's games list, updated December 10, marks only these four with 3D-Guided Neural Rendering. The developers of Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally and Assetto Corsa EVO added DLSS 5 on their own, which makes eight. Other named games still need their own patch.",
    evidence: "NVIDIA RTX games list",
    sourceHref: "https://www.nvidia.com/en-us/geforce/news/nvidia-rtx-games-engines-apps/",
    status: "Eight live games, four on NVIDIA's list; others pending",
    confidence: "High",
    whatWouldChangeIt: "Individual game patch notes confirming the exact mode, date, and supported GPU tiers.",
  },
  {
    question: "Is the October DLSS 5 model faster?",
    currentAnswer:
      "NVIDIA says the October model costs about half the GPU time of the September model, is about 24% smaller, uses about 20% less VRAM at 4K, and raises NBA 2K27 frame rates by up to 1.4x with Neural Rendering on. PC Gamer measured about 25% at 1440p on an RTX Spark laptop preview build.",
    evidence: "NVIDIA October update article; PC Gamer test",
    sourceHref: NVIDIA_OCTOBER_UPDATE,
    status: "Vendor claim plus one independent test",
    confidence: "Medium",
    whatWouldChangeIt: "More independent tests across RTX 50 desktop cards and resolutions.",
  },
  {
    question: "Does NVIDIA's 370 FPS example predict my frame rate?",
    currentAnswer:
      "No. NVIDIA shows 370 FPS at 4K Ultra with ray tracing on an RTX 5090 while describing DLSS 5 together with Super Resolution and Multi Frame Generation. It does not isolate the FPS effect of Neural Rendering or predict other GPUs.",
    evidence: "NVIDIA NBA 2K27 driver article",
    sourceHref: NVIDIA_NBA_DRIVER,
    status: "Vendor example, not a per-card benchmark",
    confidence: "High",
    whatWouldChangeIt: "Repeatable measurements that show each setting and GPU separately.",
  },
  {
    question: "Is DLSS 4.5 the same thing as DLSS 5?",
    currentAnswer:
      "No. DLSS 4.5 is the current Super Resolution and Dynamic Multi Frame Generation stack. DLSS 5 is the neural rendering layer focused on visual fidelity.",
    evidence: "NVIDIA DLSS 4.5 announcement and DLSS feature page",
    sourceHref: NVIDIA_DLSS45,
    status: "Different feature generation",
    confidence: "High",
    whatWouldChangeIt: "A future NVIDIA naming or support revision.",
  },
];

const relatedPages = [
  {
    href: "/dlss-5-supported-cards",
    title: "Supported cards",
    copy: "Use this when the question is GPU compatibility by model or generation.",
  },
  {
    href: "/dlss-5-games",
    title: "Games tracker",
    copy: "Use this when the question is whether a named game is announced or verified.",
  },
  {
    href: "/dlss-5-vs-dlss-4-5",
    title: "DLSS 5 vs 4.5",
    copy: "Use this to separate the new visual layer from current performance features.",
  },
  {
    href: "/dlss-5-system-requirements",
    title: "System requirements",
    copy: "Use this when the question is minimum PC readiness rather than one card.",
  },
];

const faqItems = [
  {
    question: "What is confirmed about DLSS 5 right now?",
    answer:
      "DLSS 5 is live in eight games (NBA 2K27, Hogwarts Legacy, War Thunder, Where Winds Meet, Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally and Assetto Corsa EVO) for RTX 50 desktop and laptop GPUs. NVIDIA confirms the first four for RTX Spark laptops too. It describes it as 3D-guided Neural Rendering focused on lighting, materials, and visual fidelity.",
  },
  {
    question: "Is RTX 40 confirmed for DLSS 5?",
    answer:
      "RTX 40 is planned, not live. NVIDIA has not published a public release date or player setup path for RTX 40 DLSS 5 support.",
  },
  {
    question: "Why use an evidence tracker for DLSS 5?",
    answer:
      "Many DLSS 5 searches mix confirmed facts, preview footage, current DLSS 4.5 features, and upgrade guesses. The tracker separates each claim by source, confidence, and what would change the answer.",
  },
];

function confidenceClass(confidence: Confidence): string {
  if (confidence === "High") {
    return "border-green-500/30 bg-green-500/10 text-green-300";
  }

  if (confidence === "Medium") {
    return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
  }

  return "border-red-500/30 bg-red-500/10 text-red-300";
}

export default function Dlss5EvidenceTrackerPage() {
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
        name: "Evidence Tracker",
        item: "https://www.dlss5.net/dlss-5-evidence-tracker",
      },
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

      <main className="max-w-5xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <span>Evidence tracker</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-blue-400 mb-3">
            Last checked December 22, 2026
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            DLSS 5 Evidence Tracker
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This page is the site&apos;s source-of-truth layer. It separates confirmed
            facts, planned support, unsupported hardware, and open questions so readers do
            not have to guess which answer is solid.
          </p>
        </header>

        <section className="mb-10 rounded-lg border border-green-500/30 bg-green-500/5 p-5">
          <h2 className="text-2xl font-bold mb-3">Is DLSS 5 confirmed?</h2>
          <p className="text-foreground/80 leading-relaxed">
            Yes. NVIDIA has launched DLSS 5 as a real-time neural rendering feature for
            visual fidelity, and it is live in eight games. What still needs tracking is the broader rollout:
            RTX 40 timing, other game patches, and per-game settings.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">From announcement to playable setup</h2>
          <ol className="space-y-3 text-sm leading-relaxed">
            <li className="rounded-lg border border-border p-4">
              <strong>March 16, 2026: Announcement.</strong> NVIDIA introduced neural
              rendering. No player setup was documented yet.
              {" "}<a href={NVIDIA_DLSS5_ANNOUNCEMENT} className="text-blue-400 hover:underline">Original announcement ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>September 1, 2026: GPU coverage.</strong> NVIDIA named NBA 2K27
              and all RTX 50 desktop and laptop GPUs. The article did not measure FPS for
              every model. <a href={NVIDIA_DLSS5} className="text-blue-400 hover:underline">Launch article ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>September 3, 2026: Player setup.</strong> NVIDIA&apos;s driver note
              documented the released game, driver, and in-game option. NBA 2K27 is
              marked live; other announced games still need their own release evidence.
              {" "}<a href={NVIDIA_NBA_DRIVER} className="text-blue-400 hover:underline">Driver note ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>September 22, 2026: Developer controls.</strong> NVIDIA documented
              one-frame-in, one-frame-out processing, Structure and Tone Intensity controls,
              and masks that let developers target or protect scene elements. These are
              developer controls, not extra settings promised to players.
              {" "}<a href={NVIDIA_DEVELOPER_BRIEF} className="text-blue-400 hover:underline">Developer brief ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>October 16, 2026: Faster model.</strong> NVIDIA shipped a revised
              Neural Rendering model in NBA 2K27 for RTX 50, RTX Spark laptops, and GeForce
              NOW, and dated Hogwarts Legacy (November 5) and Where Winds Meet (late
              November). The speed figures are NVIDIA&apos;s; the first independent check
              came from{" "}
              <a href={PCGAMER_OCTOBER_TEST} className="text-blue-400 hover:underline">PC Gamer ↗</a>.
              {" "}<a href={NVIDIA_OCTOBER_UPDATE} className="text-blue-400 hover:underline">October update ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>November 5, 2026: Hogwarts Legacy goes live.</strong> Hogwarts Legacy got DLSS 5
              on RTX 50, RTX Spark, and GeForce NOW Ultimate with driver 621.14. NVIDIA also
              dated War Thunder (mid-November) and Where Winds Meet (November 23). RTX 40 is
              still not included.
              {" "}<a href="https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/" className="text-blue-400 hover:underline">November update ↗</a>
              {" "}<Link href="/games/hogwarts-legacy-dlss-5" className="text-blue-400 hover:underline">Hogwarts Legacy guide</Link>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>November 12, 2026: War Thunder goes live.</strong> War Thunder added DLSS 5
              with its Eagle&apos;s Shadow major update, on RTX 50 and RTX Spark. RTX 40 is still
              not included.
              {" "}<a href="https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/" className="text-blue-400 hover:underline">NVIDIA War Thunder article ↗</a>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>November 23, 2026: Where Winds Meet goes live.</strong> Where Winds Meet added DLSS 5 (November 24
              outside North America) with driver 621.24.
              {" "}<Link href="/games/where-winds-meet-dlss-5" className="text-blue-400 hover:underline">Where Winds Meet guide</Link>
            </li>
            <li className="rounded-lg border border-border p-4">
              <strong>December 10, 2026: New game announced.</strong> NVIDIA said Atomic Heart: The CUBE will
              launch with DLSS 5. The game has no release date. RTX 40 still has none either.
              {" "}<a href="https://www.nvidia.com/en-us/geforce/news/atomic-heart-the-cube-exodus-demo-geforce-rtx-geforce-now-rtx-spark-dlss/" className="text-blue-400 hover:underline">December announcement ↗</a>
            </li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Claim-by-claim status</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-4 py-3 text-left font-semibold">Question</th>
                  <th className="px-4 py-3 text-left font-semibold">Current answer</th>
                  <th className="px-4 py-3 text-left font-semibold">Evidence state</th>
                  <th className="px-4 py-3 text-left font-semibold">Confidence</th>
                  <th className="px-4 py-3 text-left font-semibold">What would change it</th>
                </tr>
              </thead>
              <tbody>
                {evidenceRows.map((row, index) => (
                  <tr
                    key={row.question}
                    className={`border-b border-border/50 ${index % 2 ? "bg-muted/15" : ""}`}
                  >
                    <td className="px-4 py-3 font-medium">{row.question}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.currentAnswer}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div className="mb-1 text-foreground/80">{row.status}</div>
                      <a href={row.sourceHref} className="text-blue-400 hover:underline">
                        {row.evidence}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs ${confidenceClass(
                          row.confidence
                        )}`}
                      >
                        {row.confidence}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{row.whatWouldChangeIt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border p-5">
            <h2 className="text-xl font-bold mb-3">Confirmed</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Use this label only when NVIDIA or a game publisher has said the thing
              directly in public release material.
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h2 className="text-xl font-bold mb-3">Announced</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Use this for planned game support, partner support, or a release window that
              still needs launch-day patch notes.
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h2 className="text-xl font-bold mb-3">Unsupported or no DLSS</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Use unsupported when there is no current official DLSS 5 support, and no
              DLSS when the hardware cannot run local DLSS at all.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Where to go next</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
              >
                <div className="font-semibold mb-1">{page.title}</div>
                <p className="text-sm text-muted-foreground">{page.copy}</p>
              </Link>
            ))}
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
          <h2 className="text-xl font-bold text-foreground mb-3">Primary sources</h2>
          <p>
            Primary reporting: {" "}
            <a href={NVIDIA_DLSS5} className="text-blue-400 hover:underline">
              NVIDIA&apos;s DLSS 5 launch article
            </a>
            ,{" "}
            <a href={NVIDIA_DLSS_TECH} className="text-blue-400 hover:underline">
              NVIDIA&apos;s DLSS technology page
            </a>
            ,{" "}
            <a href={NVIDIA_DLSS45} className="text-blue-400 hover:underline">
              NVIDIA&apos;s DLSS 4.5 announcement
            </a>
            ,{" "}
            <a href={NVIDIA_NBA_DRIVER} className="text-blue-400 hover:underline">
              NVIDIA&apos;s NBA 2K27 Game Ready Driver note
            </a>
            , and{" "}
            <a href={NVIDIA_DEVELOPER_BRIEF} className="text-blue-400 hover:underline">
              NVIDIA&apos;s developer brief
            </a>
            . It intentionally avoids turning previews, rumors, or upgrade guesses into
            definitive compatibility claims.
          </p>
        </section>
        <ArticleTrustBlock reviewedAt="2026-12-22" />
      </main>
    </>
  );
}
