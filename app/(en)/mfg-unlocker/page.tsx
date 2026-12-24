import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import { OG_IMAGE_MFG_UNLOCKER } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/mfg-unlocker";
const TITLE = "MFG Unlocker: What It Does, Supported GPUs and Risks";
const DESCRIPTION =
  "MFG Unlocker is a free mod that adds DLSS Multi Frame Generation to RTX 40, 30 and 20 cards. See what your GPU gains, the ban risk, and official options.";
const CHECKED = "2026-12-24";
const CHECKED_LABEL = "December 24, 2026";

const SOURCES = {
  project: "https://github.com/dashdogy/MFG-Unlocker",
  nvidiaDlss: "https://www.nvidia.com/en-us/geforce/technologies/dlss/",
  nvidiaMfg: "https://www.nvidia.com/en-us/geforce/news/dlss4-multi-frame-generation-ai-innovations/",
  smoothMotion: "https://www.nvidia.com/en-us/geforce/news/nvidia-app-global-dlss-overrides-rtx-40-series-smooth-motion/",
  fsr3: "https://gpuopen.com/news/fsr3-announce/",
  tomsTest: "https://www.tomshardware.com/pc-components/gpus/we-tested-dlss-multi-frame-generation-on-rtx-40-series-gpus-new-mod-brings-rtx-50-series-exclusive-feature-to-older-cards-and-it-really-works",
  tomsBlock: "https://www.tomshardware.com/video-games/pc-gaming/nvidia-app-update-fails-to-block-unofficial-dlss-multi-frame-generation-on-rtx-40-series-modders-restore-support-across-multiple-games-within-hours",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/mfg-unlocker" },
  openGraph: { images: [OG_IMAGE_MFG_UNLOCKER], title: TITLE, description: DESCRIPTION, type: "article", url: PAGE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_MFG_UNLOCKER.url] },
};

const jumpLinks = [
  { href: "#your-gpu", label: "Your GPU" },
  { href: "#real-frames", label: "Real vs generated frames" },
  { href: "#latency", label: "RTX 40 test results" },
  { href: "#anti-cheat", label: "Anti-cheat" },
  { href: "#worth-it", label: "Is it worth it?" },
  { href: "#real-project", label: "Spot the real project" },
  { href: "#faq", label: "FAQ" },
];

const MULTIPLIERS = [2, 3, 4, 5, 6];

/** `officialUpTo` and `modUpTo` are the highest frame multipliers on that card; 0 means none. */
const gpuRows = [
  { gpu: "RTX 50", officialUpTo: 6, modUpTo: 6, note: "You already have it. The mod only adds its own menu." },
  { gpu: "RTX 40", officialUpTo: 2, modUpTo: 6, note: "The mod adds 3X to 6X and Dynamic mode where the game allows it." },
  { gpu: "RTX 30", officialUpTo: 0, modUpTo: 6, note: "NVIDIA offers no Frame Generation here. The mod adds all of it." },
  { gpu: "RTX 20", officialUpTo: 0, modUpTo: 6, note: "Same as RTX 30, but newer: the project added it as experimental in October 2026." },
];

const TARGET_FPS = 120;

const LATENCY_LIMIT_MS = 60;

/** Average input latency in ms, Cyberpunk 2077 path tracing with MFG 4X, no DLSS 5 (Tom's Hardware, September 12, 2026). */
const latencyRows = [
  { gpu: "RTX 4090", ms: [42.6, 45.8, 37.2] },
  { gpu: "RTX 4080 Super", ms: [44.8, 50.8, 42.9] },
  { gpu: "RTX 4080", ms: [45.4, 51.5, 42.1] },
  { gpu: "RTX 4070 Ti Super", ms: [47.5, 57.7, 47.5] },
  { gpu: "RTX 4070 Ti", ms: [50.1, 58.3, 51.7] },
  { gpu: "RTX 4070 Super", ms: [53.1, 62.0, 53.7] },
  { gpu: "RTX 4070", ms: [59.8, 71.1, 63.1] },
  { gpu: "RTX 5070", ms: [39.1, 46.3, 52.2], official: true },
];

const sameFps = [
  { gpu: "RTX 5070", how: "Official 4X", fps: 209, ms: 46.3, bar: "bg-green-400" },
  { gpu: "RTX 4070 Ti Super", how: "Modded 4X", fps: 206, ms: 57.7, bar: "bg-orange-400" },
];

const worthIt = [
  {
    title: "It can make sense",
    tone: "border-green-500/40 bg-green-500/5",
    heading: "text-green-400",
    items: [
      "You play single-player games offline.",
      "You have an RTX 4080 or faster, or an RTX 4070 Ti class card at 1080p.",
      "The game already runs at about 60 FPS without frame generation.",
      "Your monitor is 144 Hz or faster.",
      "You are fine with undoing it when a game patch breaks something.",
    ],
  },
  {
    title: "Skip it",
    tone: "border-red-500/40 bg-red-500/5",
    heading: "text-red-400",
    items: [
      "The game has anti-cheat, even if you only play its story mode.",
      "You want to rescue a game that runs at 25 or 30 FPS.",
      "You play shooters where response time matters more than smoothness.",
      "You have an RTX 50 card. Use the NVIDIA App instead.",
    ],
  },
];

const officialOptions = [
  {
    gpu: "RTX 50",
    use: "Multi Frame Generation up to 6X, fixed or Dynamic",
    where: "Game menu or NVIDIA App",
    link: { href: "/dlss-4-5-dynamic-mfg-settings", label: "Settings guide" },
  },
  {
    gpu: "RTX 40",
    use: "DLSS Frame Generation (2X), or Smooth Motion in games without it",
    where: "Game menu, or NVIDIA App for Smooth Motion",
    link: { href: "/dlss-5-rtx-40-series", label: "RTX 40 guide" },
  },
  {
    gpu: "RTX 30 and RTX 20",
    use: "DLSS Super Resolution plus the game's AMD FSR frame generation, if it has one",
    where: "Game menu",
    link: { href: "/dlss-5-rtx-30-series", label: "RTX 30 guide" },
  },
];

const antiCheatGames = [
  "Battlefield 6 / RedSec",
  "Forza Horizon 6",
  "Gears of War: E-Day",
  "Grand Theft Auto V Enhanced",
  "Zenless Zone Zero",
];

const faqs = [
  {
    question: "What is MFG Unlocker?",
    answer:
      "A free, open-source mod by a developer called dashdogy. It turns on DLSS Multi Frame Generation on GeForce RTX 40, 30 and 20 cards, which NVIDIA officially limits to RTX 50. It is not made or supported by NVIDIA.",
  },
  {
    question: "Can MFG Unlocker get you banned?",
    answer:
      "It can cause trouble in any game with anti-cheat. The project says not to install it in those games and lists player reports from five of them, including Battlefield 6 and GTA V Enhanced. Keep it to offline single-player games.",
  },
  {
    question: "Does MFG Unlocker increase input lag?",
    answer:
      "It does not make controls faster, however high the FPS counter goes. In Tom's Hardware's Cyberpunk 2077 test at 1440p with 4X, input delay ranged from 45.8 ms on an RTX 4090 to 71.1 ms on an RTX 4070. An RTX 5070 with official MFG measured 46.3 ms.",
  },
  {
    question: "Does MFG Unlocker work on RTX 3060, 3070 and 3080?",
    answer:
      "The project lists the whole RTX 30 series with multipliers up to 6X. What you get in a given game also depends on the game, its DLSS version and the limit NVIDIA sets for that game.",
  },
  {
    question: "Does it work on AMD or Intel graphics cards?",
    answer:
      "Not with DLSS. On Radeon and Arc cards the mod can use Intel's XeSS frame generation instead, and the project calls Arc support experimental.",
  },
  {
    question: "Does MFG Unlocker add DLSS 5?",
    answer:
      "No. DLSS 5 Neural Rendering changes lighting and materials, while MFG adds frames. The mod has a DLSS 5 tab, but it does not include the NVIDIA file that tab needs. Official DLSS 5 still needs an RTX 50 card, an RTX Spark laptop or GeForce NOW Ultimate.",
  },
  {
    question: "Why does my antivirus flag MFG Unlocker?",
    answer:
      "Windows Defender and other tools flagged version 1.7.1 as a trojan. The developer calls that a false positive caused by how the mod loads into games. Do not wave a warning away: a file from anywhere other than the project's own GitHub page could be a real trojan.",
  },
  {
    question: "Can NVIDIA block MFG Unlocker?",
    answer:
      "It appears to have tried. In early September 2026 an NVIDIA App update broke mods of this kind, and modders had them working again within hours, according to Tom's Hardware. Any driver, app or game update could do the same.",
  },
  {
    question: "Will NVIDIA bring Multi Frame Generation to RTX 40 officially?",
    answer:
      "NVIDIA has not announced it. Its DLSS page still lists Multi Frame Generation for the GeForce RTX 50 series only.",
  },
];

function MultiplierRow({ row }: { row: (typeof gpuRows)[number] }) {
  return (
    <li className="p-4 sm:grid sm:grid-cols-[5rem_1fr] sm:items-center sm:gap-4">
      <h3 className="mb-2 font-semibold sm:mb-0">{row.gpu}</h3>
      <div>
        <ul className="grid grid-cols-5 gap-1.5" aria-label={`${row.gpu} frame multipliers`}>
          {MULTIPLIERS.map((multiplier) => {
            const official = multiplier <= row.officialUpTo;
            return (
              <li
                key={multiplier}
                className={`rounded-md border py-2 text-center text-sm font-semibold ${
                  official
                    ? "border-green-500/60 bg-green-500/20 text-green-300"
                    : "border-dashed border-orange-500/60 bg-orange-500/5 text-orange-300"
                }`}
              >
                {multiplier}X
                <span className="block text-xs font-normal">{official ? "official" : "mod"}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">{row.note}</p>
      </div>
    </li>
  );
}

/** Twelve frames in a row: the first of every `multiplier` frames is rendered, the rest are generated. */
function FrameStrip({ multiplier }: { multiplier: number }) {
  const rendered = TARGET_FPS / multiplier;
  return (
    <div className="grid grid-cols-[2.25rem_1fr] items-center gap-x-3 gap-y-1">
      <p className="font-semibold">{multiplier}X</p>
      <div className="grid grid-cols-12 gap-1" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className={`h-8 rounded-sm ${
              index % multiplier === 0 ? "bg-blue-400" : "border border-dashed border-muted-foreground/50 bg-muted/30"
            }`}
          />
        ))}
      </div>
      <p className="col-start-2 text-sm text-foreground/80">
        <strong className="text-foreground">{rendered} real</strong> + {TARGET_FPS - rendered} generated per second
      </p>
    </div>
  );
}

export default function MfgUnlockerPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      datePublished: CHECKED,
      dateModified: CHECKED,
      mainEntityOfPage: PAGE_URL,
      image: `https://www.dlss5.net${OG_IMAGE_MFG_UNLOCKER.url}`,
      about: { "@type": "SoftwareApplication", name: "MFG Unlocker", applicationCategory: "Game mod", operatingSystem: "Windows", sameAs: SOURCES.project },
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.dlss5.net/guides" },
        { "@type": "ListItem", position: 3, name: "MFG Unlocker", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">DLSS 5 Checker</Link>
        <span className="mx-2">/</span>
        <Link href="/guides" className="hover:text-foreground">Guides</Link>
        <span className="mx-2">/</span>
        <span>MFG Unlocker</span>
      </nav>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Checked <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          MFG Unlocker: what it does and which GPUs it works on
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">MFG Unlocker is a free mod that turns on DLSS Multi Frame Generation on RTX 40,
          RTX 30 and RTX 20 cards.</strong>{" "}
          NVIDIA officially keeps that feature for RTX 50. The mod can make a game look much smoother, but it does not make it
          respond faster, and it does not belong in online games.
        </p>
      </header>

      <aside id="warning" className="mb-8 flex gap-3 rounded-lg border border-red-500/50 bg-red-500/10 p-4">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Do not use it in online games with anti-cheat.</strong> The project itself says those games are not
          supported, and players have already reported problems in <a href="#anti-cheat" className="text-blue-400 hover:underline">five of them</a>.
          You could lose your account.
        </p>
      </aside>

      <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2 text-sm">
        {jumpLinks.map((item) => (
          <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 hover:border-blue-400">
            {item.label}
          </a>
        ))}
      </nav>

      <section id="your-gpu" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">What you get on your graphics card</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          The number is how many frames you see for each one your card really renders. Green is what NVIDIA supports. Orange
          only works with the mod.
        </p>
        <figure className="rounded-xl border border-border">
          <ul className="divide-y divide-border">
            {gpuRows.map((row) => <MultiplierRow key={row.gpu} row={row} />)}
          </ul>
          <figcaption className="border-t border-border p-4 text-sm text-muted-foreground">
            Highest multipliers on paper. A game can offer fewer. Sources:{" "}
            <a href={SOURCES.nvidiaDlss} className="text-blue-400 hover:underline">NVIDIA DLSS</a> for official support, the
            MFG Unlocker compatibility notes for the mod.
          </figcaption>
        </figure>
        <p className="mt-4 leading-relaxed text-foreground/80">
          <strong className="text-foreground">Radeon and Arc:</strong> no DLSS, with or without the mod. It can run
          Intel&apos;s XeSS frame generation on those cards instead.
        </p>
      </section>

      <section id="real-frames" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Why 120 FPS with 6X does not feel like 120 FPS</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Generated frames smooth out motion. They do not react to your mouse, because the game never calculated them. The
          higher the multiplier, the fewer real frames sit behind the same FPS number.
        </p>
        <figure className="rounded-xl border border-border p-4 sm:p-5">
          <p className="mb-4 font-semibold">Same {TARGET_FPS} FPS on screen, four ways to get there</p>
          <div className="space-y-4">
            {[2, 3, 4, 6].map((multiplier) => <FrameStrip key={multiplier} multiplier={multiplier} />)}
          </div>
          <figcaption className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-blue-400" aria-hidden="true" />Rendered by the game</span>
            <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm border border-dashed border-muted-foreground/50 bg-muted/30" aria-hidden="true" />Generated by AI</span>
          </figcaption>
        </figure>
        <p className="mt-4 leading-relaxed text-foreground/80">
          So start from the frame rate you have <em>without</em> frame generation. Around 60 FPS is a comfortable base. From
          20 or 30 FPS, the picture gets smoother but the controls stay sluggish, and mistakes in the generated frames are
          easier to see.
        </p>
      </section>

      <section id="latency" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">How it runs on RTX 40: seven cards tested</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Tom&apos;s Hardware tried the mod at 4X in Cyberpunk 2077 with path tracing. It treats {LATENCY_LIMIT_MS} ms of input
          delay as the point where controls start to feel detached. The RTX 4080 and faster cards stay well under it. The RTX
          4070 Super goes just over it at 1440p, and the RTX 4070 goes over it at 1440p and 4K.
        </p>
        <figure className="overflow-hidden rounded-xl border border-border">
          <table className="w-full table-fixed text-sm">
            <caption className="p-4 text-left font-semibold">Input delay with MFG 4X, in milliseconds (lower is better)</caption>
            <thead className="bg-muted/40">
              <tr>
                <th scope="col" className="w-[34%] p-3 text-left font-semibold">Card</th>
                <th scope="col" className="p-2 text-center font-semibold">1080p</th>
                <th scope="col" className="p-2 text-center font-semibold">1440p</th>
                <th scope="col" className="p-2 text-center font-semibold">4K</th>
              </tr>
            </thead>
            <tbody>
              {latencyRows.map((row) => (
                <tr key={row.gpu} className="border-t border-border">
                  <th scope="row" className="p-3 text-left font-medium">
                    {row.gpu}
                    {row.official && <span className="block text-xs font-normal text-green-400">official, for comparison</span>}
                  </th>
                  {row.ms.map((ms, index) => (
                    <td key={index} className="p-1.5 text-center">
                      <span
                        className={`block rounded-md py-2 font-semibold tabular-nums ${
                          ms > LATENCY_LIMIT_MS ? "bg-red-500/20 text-red-300" : ms > 50 ? "bg-yellow-500/15 text-yellow-200" : "bg-green-500/15 text-green-300"
                        }`}
                      >
                        {ms.toFixed(1)}
                        {ms > LATENCY_LIMIT_MS && <span className="block text-xs font-normal">over limit</span>}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <figcaption className="border-t border-border p-4 text-sm text-muted-foreground">
            Green is under 50 ms, yellow 50 to {LATENCY_LIMIT_MS} ms, red over {LATENCY_LIMIT_MS} ms. Source: <a href={SOURCES.tomsTest} className="text-blue-400 hover:underline">Tom&apos;s Hardware</a>, September 12,
            2026. Ultra settings, path tracing, DLSS Balanced at 1080p, Performance at 1440p, Ultra Performance at 4K. The testers
            could not explain why 1440p was slower than 4K on most RTX 40 cards.
          </figcaption>
        </figure>

        <h3 className="mb-3 mt-8 text-xl font-semibold">Same FPS, different feel</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">
          At 1440p these two cards showed almost the same frame rate. The one with the mod took about 11 ms longer to react.
        </p>
        <figure className="rounded-xl border border-border p-4 sm:p-5">
          <div className="space-y-5">
            {sameFps.map((item) => (
              <div key={item.gpu}>
                <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span><strong>{item.gpu}</strong> <span className="text-sm text-muted-foreground">{item.how}</span></span>
                  <span className="text-sm">{item.fps} FPS</span>
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-3 flex-1 rounded-full bg-muted/40" aria-hidden="true">
                    <div className={`h-3 rounded-full ${item.bar}`} style={{ width: `${(item.ms / LATENCY_LIMIT_MS) * 100}%` }} />
                  </div>
                  <span className="w-16 text-right text-sm font-semibold tabular-nums">{item.ms} ms</span>
                </div>
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            Bars show input delay; a full bar is {LATENCY_LIMIT_MS} ms. Same Tom&apos;s Hardware test.
          </figcaption>
        </figure>

        <ul className="mt-6 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
          <li><strong className="text-foreground">Smoothness:</strong> the testers saw no stutter from 4X, on a G-Sync Compatible monitor that hides small timing errors.</li>
          <li><strong className="text-foreground">Picture:</strong> 4X and above added visual junk along the bottom of the screen, on RTX 40 and RTX 50 alike.</li>
          <li><strong className="text-foreground">With a DLSS 5 mod on top:</strong> at 1440p only the RTX 4090 stayed under {LATENCY_LIMIT_MS} ms. The RTX 4070 reached 98 ms.</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          This was an early version of the mod in one demanding game, so newer versions may behave differently. We found no
          card-by-card test of this quality for RTX 30 or RTX 20.
        </p>
      </section>

      <section id="why-rtx-50" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Why NVIDIA limits it to RTX 50</h2>
        <p>
          NVIDIA&apos;s reason is timing. Several generated frames have to reach the screen at even intervals. Older cards leave
          that to the processor, and NVIDIA says the small errors{" "}
          <a href={SOURCES.nvidiaMfg} className="text-blue-400 hover:underline">add up with every extra frame</a>. RTX 50 cards
          handle it in the display hardware, which NVIDIA calls Flip Metering.
        </p>
        <p>
          The mod shows that older cards can generate the frames. It does not give them RTX 50 display hardware. If a
          high multiplier stutters on your screen, a lower one may look better even though the FPS counter drops.
        </p>
      </section>

      <section id="anti-cheat" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Games where it has caused anti-cheat trouble</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          The mod works by loading its own code into the game. That is also how many cheats work, and anti-cheat software cannot
          tell your intentions. The project&apos;s notes name player reports from these games:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {antiCheatGames.map((game) => (
            <li key={game} className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3 font-medium">
              <ShieldAlert className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />{game}
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-relaxed text-foreground/80">
          A game missing from this list is not cleared. If it has anti-cheat, leave the mod out. The same goes for titles with
          both a story mode and an online mode.
        </p>
      </section>

      <section id="worth-it" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Is MFG Unlocker worth it?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {worthIt.map((group) => (
            <div key={group.title} className={`rounded-lg border p-5 ${group.tone}`}>
              <h3 className={`mb-3 text-lg font-semibold ${group.heading}`}>{group.title}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mb-2 mt-8 text-xl font-semibold">Try the official option first</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">These are built into the game or NVIDIA&apos;s own app, so nothing has to be modified.</p>
        <dl className="divide-y divide-border rounded-lg border border-border">
          {officialOptions.map((item) => (
            <div key={item.gpu} className="p-4 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="font-semibold">{item.gpu}</dt>
              <dd className="mt-1 leading-relaxed text-foreground/80 sm:mt-0">
                {item.use}
                <span className="block text-sm text-muted-foreground">{item.where}</span>
                <Link href={item.link.href} className="inline-flex min-h-11 items-center text-sm text-blue-400 hover:underline">{item.link.label}</Link>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">
          Sources: <a href={SOURCES.smoothMotion} className="text-blue-400 hover:underline">NVIDIA on Smooth Motion for RTX 40</a>,{" "}
          <a href={SOURCES.fsr3} className="text-blue-400 hover:underline">AMD on FSR 3 and GeForce cards</a>.
        </p>
      </section>

      <section id="real-project" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">How to tell the real project from a copy</h2>
        <p>
          Several mods have nearly the same name, and a popular DLL file is an easy disguise for malware. This is the
          original project:
        </p>
        <div className="rounded-lg border border-border p-4 sm:p-5">
          <p className="font-semibold text-foreground">MFG Unlocker by dashdogy</p>
          <p className="mt-1 text-sm">
            Open source under the MIT licence. First published in late August 2026, version 1.8.1 on December 23, 2026.
          </p>
          <a href={SOURCES.project} rel="nofollow noopener" className="mt-2 inline-flex min-h-11 items-center break-all text-blue-400 hover:underline">
            github.com/dashdogy/MFG-Unlocker
          </a>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-foreground">Walk away from paid versions, installers and &quot;mirror&quot; sites.</strong> The project is free and tells users to get it only from its GitHub page.</li>
          <li><strong className="text-foreground">Take antivirus warnings seriously.</strong> Defender flagged version 1.7.1. The developer says it was a false alarm and publishes a checksum with each version, so users can confirm a file was not altered.</li>
          <li><strong className="text-foreground">Expect frequent changes.</strong> There have been more than 20 versions in four months. Advice in an older video may no longer apply, and a game patch can break things overnight.</li>
        </ul>
        <p>
          We are not connected to the project, have not tested the mod ourselves, and do not host files or give installation
          steps. For mods that add DLSS 5 itself, see{" "}
          <Link href="/dlss-5-mods" className="text-blue-400 hover:underline">DLSS 5 mods and their risks</Link>.
        </p>
      </section>

      <section id="faq" className="mb-12 scroll-mt-24 space-y-5">
        <h2 className="text-2xl font-bold">MFG Unlocker FAQ</h2>
        {faqs.map((item) => (
          <div key={item.question}>
            <h3 className="mb-1 font-semibold">{item.question}</h3>
            <p className="leading-relaxed text-foreground/80">{item.answer}</p>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          The NVIDIA App update was covered by{" "}
          <a href={SOURCES.tomsBlock} className="text-blue-400 hover:underline">Tom&apos;s Hardware</a>. Not sure about the terms? Read{" "}
          <Link href="/dlss-frame-generation-vs-multi-frame-generation" className="text-blue-400 hover:underline">Frame Generation vs Multi Frame Generation</Link>.
        </p>
      </section>

      <ArticleTrustBlock reviewedAt={CHECKED} />
    </main>
  );
}
