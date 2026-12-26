import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { OG_IMAGE_EN } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "DLSS 5 Games: 4 Live Titles, Announced List & Driver Status",
  description:
    "4 live DLSS 5 games now: NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet on RTX 50. Track announced titles, drivers, and RTX 40 status.",
  alternates: {
    canonical: "/dlss-5-games",
    languages: {
      en: "https://www.dlss5.net/dlss-5-games",
      "pt-BR": "https://www.dlss5.net/pt/dlss-5-jogos",
      de: "https://www.dlss5.net/de/dlss-5-spiele",
      "x-default": "https://www.dlss5.net/dlss-5-games",
    },
  },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 Games: 4 Live Titles, Announced List & Driver Status",
    description:
      "4 live DLSS 5 games now: NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet on RTX 50. Track announced titles, drivers, and RTX 40 status.",
    url: "https://www.dlss5.net/dlss-5-games",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "DLSS 5 Games: 4 Live Titles, Announced List & Driver Status",
    description:
      "4 live DLSS 5 games now: NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet on RTX 50. Track announced titles, drivers, and RTX 40 status.",
  },
};

const NVIDIA_ANNOUNCEMENT = "https://nvidianews.nvidia.com/news/nvidia-dlss-5-delivers-ai-powered-breakthrough-in-visual-fidelity-for-games";
const NBA_SUPPORT = "https://support.nba2k.com/hc/en-us/articles/55077998389267-NBA-2K27-NVIDIA-DLSS-5";
const NBA_DRIVER = "https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/";
const NVIDIA_NOVEMBER_UPDATE = "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/";

// Last date each row was checked against official sources.
// All rows were checked against NVIDIA's RTX games list on this date.
const CHECKED_ON = "2026-12-22";

function formatCheckedDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

type AnnouncedGame = {
  title: string;
  href?: string;
  publisherSignal: string;
  status: string;
  platform?: string;
  patch?: string;
  source?: string;
  sourceLabel?: string;
};

const announcedGames: AnnouncedGame[] = [
  {
    title: "Metro 2033 Redux and Metro: Last Light Redux",
    publisherSignal: "4A Games",
    status: "Live on RTX 50",
    platform: "Local PC: RTX 50. Not on NVIDIA's own DLSS 5 list; GeForce NOW support for DLSS 5 is not confirmed.",
    patch: "Added October 22, 2026 in the next-gen update. In Video settings, set the upscaler to DLSS and turn on DLSS-NR.",
    source: "https://www.tweaktown.com/news/114252/metro-2033-redux-adds-official-dlss-5-support-as-part-of-its-next-gen-update/index.html",
    sourceLabel: "TweakTown",
  },
  {
    title: "Assetto Corsa Rally",
    publisherSignal: "Supernova Games Studios",
    status: "Live on RTX 50",
    platform: "Local PC: RTX 50. Not on NVIDIA's own DLSS 5 list; GeForce NOW support for DLSS 5 is not confirmed.",
    patch: "Added November 19, 2026 in Early Access update 0.7. Look for it in the graphics settings.",
    source: "https://framesgames.com/dlss-5-assetto-corsa-rally/",
    sourceLabel: "FramesGames",
  },
  {
    title: "Assetto Corsa EVO",
    publisherSignal: "Kunos Simulazioni",
    status: "Live on RTX 50",
    platform: "Notebookcheck reports RTX 50, RTX Spark and GeForce NOW Ultimate. Not on NVIDIA's own DLSS 5 list yet.",
    patch: "Added December 9, 2026 in Early Access update 0.10. Graphics settings, Neural Rendering section.",
    source: "https://framesgames.com/dlss-5-assetto-corsa-evo/",
    sourceLabel: "FramesGames",
  },
  {
    title: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    publisherSignal: "2K / Visual Concepts",
    status: "Live on RTX 50",
  },
  {
    title: "AION 2",
    publisherSignal: "NCSOFT",
    status: "Announced by NVIDIA",
  },
  {
    title: "Assassin's Creed Shadows",
    publisherSignal: "Ubisoft / Vantage Studios",
    status: "Announced; live patch not verified",
  },
  {
    title: "Atomic Heart: The CUBE",
    publisherSignal: "Mundfish",
    status: "Announced by NVIDIA",
    platform: "Announced for RTX 50, RTX Spark, and GeForce NOW.",
    patch: "Announced December 10, 2026. The game itself has no release date yet.",
    source: "https://www.nvidia.com/en-us/geforce/news/atomic-heart-the-cube-exodus-demo-geforce-rtx-geforce-now-rtx-spark-dlss/",
    sourceLabel: "NVIDIA December announcement",
  },
  {
    title: "Black State",
    publisherSignal: "Developer support announced",
    status: "Announced by NVIDIA",
  },
  {
    title: "CINDER CITY",
    publisherSignal: "NCSOFT",
    status: "Announced by NVIDIA",
  },
  {
    title: "Delta Force",
    publisherSignal: "Tencent ecosystem",
    status: "Announced by NVIDIA",
  },
  {
    title: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    publisherSignal: "Warner Bros. Games / Avalanche Software",
    status: "Live on RTX 50",
    platform: "Local PC: RTX 50 desktop/laptop and RTX Spark. GeForce NOW Ultimate. RTX 40 not included.",
    patch: "Live since November 5. Driver 621.14 WHQL. Game Settings → Display Settings → Upscale Type: NVIDIA DLSS → Neural Rendering.",
    source: NVIDIA_NOVEMBER_UPDATE,
    sourceLabel: "NVIDIA launch article",
  },
  {
    title: "Justice",
    publisherSignal: "NetEase",
    status: "Announced by NVIDIA",
  },
  {
    title: "NARAKA: BLADEPOINT",
    publisherSignal: "NetEase",
    status: "Announced by NVIDIA",
  },
  {
    title: "NTE: Neverness to Everness",
    publisherSignal: "Hotta Studio",
    status: "Announced by NVIDIA",
  },
  {
    title: "Phantom Blade Zero",
    publisherSignal: "S-GAME",
    status: "Announced by NVIDIA",
  },
  {
    title: "Resident Evil Requiem",
    publisherSignal: "CAPCOM",
    status: "Announced; live patch not verified",
  },
  {
    title: "Sea of Remnants",
    publisherSignal: "Developer support announced",
    status: "Announced by NVIDIA",
  },
  {
    title: "Starfield",
    publisherSignal: "Bethesda Game Studios",
    status: "Announced; live patch not verified",
  },
  {
    title: "War Thunder",
    publisherSignal: "Gaijin Entertainment",
    status: "Live on RTX 50",
    platform: "Local PC: RTX 50 desktop/laptop and RTX Spark. GeForce NOW Ultimate (confirmed November 26, 2026). RTX 40 not included.",
    patch: "Added in Eagle's Shadow (changelog November 11; NVIDIA launch November 12; updated model in patch 2.61.0.42 on November 25). Driver 621.14 WHQL or newer. Enable under Settings → Graphics → Display → Neural Rendering.",
    source: "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/",
    sourceLabel: "NVIDIA launch article",
  },
  {
    title: "The Elder Scrolls IV: Oblivion Remastered",
    publisherSignal: "Bethesda ecosystem",
    status: "Announced by NVIDIA",
  },
  {
    title: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    publisherSignal: "Everstone Studio",
    status: "Live on RTX 50",
    platform: "Local PC: RTX 50 desktop/laptop and RTX Spark. GeForce NOW Ultimate. RTX 40 not included.",
    patch: "Live since November 23 (North America) and November 24 elsewhere. Driver 621.24 WHQL. Turn on Neural Rendering in the graphics settings after updating.",
    source: "https://www.dsogaming.com/articles/where-winds-meet-has-the-best-official-dlss-5-implementation/",
    sourceLabel: "DSOGaming first test",
  },
];

const previewExamples = [
  "NBA 2K27",
  "Resident Evil Requiem",
  "EA SPORTS FC",
  "Starfield",
  "Hogwarts Legacy",
  "NVIDIA Zorah tech demo",
];

const relatedLinks = [
  {
    href: "/dlss-5-download",
    title: "DLSS 5 download and setup",
    description: "Find the official driver and game-update paths before checking the in-game setting.",
  },
  {
    href: "/dlss-4-5-games",
    title: "Current DLSS 4.5 games",
    description: "Separate live and announced 4.5 support from current DLSS 5 game support.",
  },
  {
    href: "/dlss-5-evidence-tracker",
    title: "Evidence tracker",
    description: "See which DLSS 5 claims are confirmed, announced, or still open.",
  },
  {
    href: "/dlss-5-vs-dlss-4-5",
    title: "DLSS 5 vs DLSS 4.5",
    description: "Separate the new visual layer from current performance features.",
  },
  {
    href: "/dlss-5-supported-cards",
    title: "DLSS 5 supported cards",
    description: "Check whether the GPU question is confirmed, planned, unsupported, or unavailable.",
  },
  {
    href: "/dlss-5-system-requirements",
    title: "System requirements",
    description: "Separate official requirements from buying-guide guesswork.",
  },
  {
    href: "/dlss-5-rtx-40-series",
    title: "RTX 40 series status",
    description: "A cautious answer for RTX 4090, 4080, 4070, and 4060 owners.",
  },
];

const faqItems = [
  {
    question: "What games support DLSS 5?",
    answer:
      "Eight games support DLSS 5 now on GeForce RTX 50 cards. NVIDIA lists NBA 2K27, Hogwarts Legacy (since November 5, 2026), War Thunder (since November 12) and Where Winds Meet (since November 23). Developers also added it to Metro 2033 Redux and Metro: Last Light Redux (October 22), Assetto Corsa Rally (November 19) and Assetto Corsa EVO (December 9). NVIDIA has also announced titles including Starfield, Resident Evil Requiem, Assassin's Creed Shadows, Phantom Blade Zero, Delta Force, AION 2, and, on December 10, Atomic Heart: The CUBE. None of those has DLSS 5 yet. Portal with RTX and the Half-Life 2 RTX demo also have a DLSS 5 option through RTX Remix 1.6.",
  },
  {
    question: "Is DLSS 5 available in games now?",
    answer:
      "Yes, in eight games on RTX 50 cards: NBA 2K27, Hogwarts Legacy, War Thunder, Where Winds Meet, Metro 2033 Redux, Metro: Last Light Redux, Assetto Corsa Rally and Assetto Corsa EVO. Other announced titles should still be treated as announced or pending verification until their own patch notes and settings are public.",
  },
  {
    question: "Is DLSS 5 out in Hogwarts Legacy?",
    answer:
      "Yes. The Hogwarts Legacy DLSS 5 update went live on November 5, 2026 for RTX 50 Series GPUs, RTX Spark PCs, and GeForce NOW Ultimate, using the faster October Neural Rendering model. Enable it in Display Settings after setting Upscale Type to NVIDIA DLSS. RTX 40 is not on the list.",
  },
  {
    question: "Does Where Winds Meet have DLSS 5?",
    answer:
      "Yes. The DLSS 5 update went live on November 23, 2026 in North America and November 24 elsewhere, for RTX 50 Series GPUs, RTX Spark PCs, and GeForce NOW Ultimate. Install driver 621.24 or newer, update the game, and turn on Neural Rendering in the graphics settings. RTX 40 is not supported.",
  },
  {
    question: "Does a DLSS 5 game mean every RTX GPU can use it?",
    answer:
      "No. Game support and GPU support are separate. A game can integrate DLSS 5 while only specific RTX GPU families or features are available to a given player.",
  },
];

const NVIDIA_WAR_THUNDER = "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/";
const HOGWARTS_SUPPORT = "https://portkeygamessupport.wbgames.com/hc/en-us/articles/56349775286419-Enabling-NVIDIA-DLSS-5-Neural-Rendering-in-Hogwarts-Legacy-PC-Steam-EGS-or-Windows-PC";

const rolloutTimeline = [
  { date: "Sep 3", iso: "2026-09-03", title: "NBA 2K27", detail: "DLSS 5 launches on RTX 50", live: true },
  { date: "Oct 16", iso: "2026-10-16", title: "Faster model", detail: "October model; RTX Spark added", live: true },
  { date: "Nov 5", iso: "2026-11-05", title: "Hogwarts Legacy", detail: "RTX 50, RTX Spark and GeForce NOW", live: true },
  { date: "Nov 12", iso: "2026-11-12", title: "War Thunder", detail: "Eagle's Shadow update", live: true },
  { date: "Nov 23", iso: "2026-11-23", title: "Where Winds Meet", detail: "Needs driver 621.24 or newer", live: true },
];

type Support = "yes" | "no" | "unconfirmed";
const hardwareColumns = ["RTX 50", "RTX Spark", "GeForce NOW", "RTX 40"] as const;
const liveGames: Array<{ title: string; href?: string; support: Support[] }> = [
  { title: "NBA 2K27", href: "/games/nba-2k27-dlss-5", support: ["yes", "yes", "yes", "no"] },
  { title: "Hogwarts Legacy", href: "/games/hogwarts-legacy-dlss-5", support: ["yes", "yes", "yes", "no"] },
  { title: "War Thunder", href: "/games/war-thunder-dlss-5", support: ["yes", "yes", "yes", "no"] },
  { title: "Where Winds Meet", href: "/games/where-winds-meet-dlss-5", support: ["yes", "yes", "yes", "no"] },
  { title: "Metro 2033 Redux", support: ["yes", "unconfirmed", "unconfirmed", "no"] },
  { title: "Metro: Last Light Redux", support: ["yes", "unconfirmed", "unconfirmed", "no"] },
  { title: "Assetto Corsa Rally", support: ["yes", "unconfirmed", "unconfirmed", "no"] },
  { title: "Assetto Corsa EVO", support: ["yes", "unconfirmed", "unconfirmed", "no"] },
];

const SUPPORT_LABEL: Record<Support, { symbol: string; text: string; className: string }> = {
  yes: { symbol: "✓", text: "Supported", className: "text-green-400" },
  no: { symbol: "—", text: "Not supported", className: "text-muted-foreground" },
  unconfirmed: { symbol: "?", text: "Not confirmed", className: "text-yellow-400" },
};

const setupCards = [
  {
    title: "NBA 2K27",
    path: "Features → Video Settings → DLSS Neural Rendering",
    toggle: "F9 compares on and off",
    driver: "Driver 616.64 or newer",
    href: "/games/nba-2k27-dlss-5#how-to-enable",
    linkLabel: "NBA 2K27 setup guide",
  },
  {
    title: "Hogwarts Legacy",
    path: "Game Settings → Display Settings → Upscale Type: NVIDIA DLSS → Neural Rendering",
    toggle: "Shift+Alt+B toggles it in-game",
    driver: "Driver 621.14 or newer",
    href: "/games/hogwarts-legacy-dlss-5#how-to-enable",
    linkLabel: "Hogwarts Legacy setup guide",
  },
  {
    title: "War Thunder",
    path: "Settings → Graphics → Display → Neural Rendering",
    toggle: "F9 compares on and off",
    driver: "Driver 621.14 or newer",
    href: "/games/war-thunder-dlss-5#turn-on",
    linkLabel: "War Thunder setup guide",
  },
  {
    title: "Where Winds Meet",
    path: "Update the game, then turn on Neural Rendering in the graphics settings",
    toggle: "Optional toggle with customizable in-game visual controls",
    driver: "Driver 621.24 or newer",
    href: "/games/where-winds-meet-dlss-5#how-to-enable",
    linkLabel: "Where Winds Meet setup guide",
  },
  {
    title: "Metro 2033 Redux and Last Light Redux",
    path: "Video settings: set the upscaler to DLSS, then turn on DLSS-NR",
    toggle: "Added October 22, 2026",
    driver: "No published minimum driver; use the latest",
    href: "https://www.tweaktown.com/news/114252/metro-2033-redux-adds-official-dlss-5-support-as-part-of-its-next-gen-update/index.html",
    linkLabel: "TweakTown report",
  },
  {
    title: "Assetto Corsa Rally",
    path: "Look in the graphics settings; the studio has not published the exact menu",
    toggle: "Added November 19, 2026",
    driver: "No published minimum driver; use the latest",
    href: "https://framesgames.com/dlss-5-assetto-corsa-rally/",
    linkLabel: "FramesGames report",
  },
  {
    title: "Assetto Corsa EVO",
    path: "Graphics settings → Neural Rendering section, with seven options",
    toggle: "Added December 9, 2026",
    driver: "No published minimum driver; use the latest",
    href: "https://framesgames.com/dlss-5-assetto-corsa-evo/",
    linkLabel: "FramesGames report",
  },
];

export default function Dlss5GamesPage() {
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

  const liveGamesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Games with DLSS 5 available now",
    itemListElement: liveGames.map((game, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: game.title,
      ...(game.href ? { url: `https://www.dlss5.net${game.href}` } : {}),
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
        name: "DLSS 5 Games",
        item: "https://www.dlss5.net/dlss-5-games",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(liveGamesJsonLd) }}
      />

      <main className="max-w-5xl mx-auto px-4 py-12">
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            DLSS 5 Checker
          </Link>
          <span className="mx-2">/</span>
          <span>Games list</span>
        </nav>

        <header className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-blue-400 mb-3">
            8 live DLSS 5 games, 4 of them on NVIDIA&apos;s list · Checked December 26, 2026
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            DLSS 5 Games Tracker
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            DLSS 5 is public now, but that does not make every announced game live. You can
            play it today in NBA 2K27, in Hogwarts Legacy since November 5, in War Thunder
            since November 12, and in Where Winds Meet since November 23. Four more games got it from
            their developers: two Metro Redux games, Assetto Corsa Rally and Assetto Corsa EVO. The rest of the list still needs game-specific patch notes and
            visible settings before a title should be called supported.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Also in{" "}
            <Link href="/pt/dlss-5-jogos" lang="pt-BR" className="text-blue-400 hover:underline">Português</Link>
            {" · "}
            <Link href="/de/dlss-5-spiele" lang="de" className="text-blue-400 hover:underline">Deutsch</Link>
          </p>
        </header>

        <section className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-5">
            <h2 className="font-bold mb-2">Fast answer</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Eight games have DLSS 5 now on RTX 50 cards. NVIDIA lists NBA 2K27, Hogwarts Legacy,
              War Thunder and Where Winds Meet. Metro 2033 Redux, Metro: Last Light Redux, Assetto
              Corsa Rally and Assetto Corsa EVO have it too, added by their developers. Other named titles
              remain announced until their own patch is public.
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h2 className="font-bold mb-2">Important caveat</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              A game being listed does not guarantee every RTX card can use every DLSS
              feature. Hardware support and game integration are separate checks.
            </p>
          </div>
          <div className="rounded-lg border border-border p-5">
            <h2 className="font-bold mb-2">Why players should check twice</h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              A game listing can say DLSS 5 while your GPU, driver, or game build still
              decides whether the option appears for you. Follow our{" "}
              <Link href="/dlss-5-download" className="text-blue-400 hover:underline">
                DLSS 5 download and driver setup guide
              </Link>{" "}
              to verify the official driver path.
            </p>
          </div>
        </section>

        <UpdateAlertForm
          defaultTopics={["games", "rtx40"]}
          sourcePage="/dlss-5-games"
          heading="Get notified when new DLSS 5 games go live"
        />

        <section id="live-now" className="mb-10 scroll-mt-24 space-y-6" aria-labelledby="live-now-heading">
          <div>
            <h2 id="live-now-heading" className="text-2xl font-bold mb-2">DLSS 5 games you can play now</h2>
            <p className="text-foreground/80 leading-relaxed">
              The rollout so far, which hardware each live game supports, and where to find
              the setting in each one.
            </p>
          </div>

          <figure className="rounded-lg border border-border p-4 sm:p-5">
            <figcaption className="mb-4 text-sm font-semibold">NVIDIA&apos;s DLSS 5 rollout in 2026</figcaption>
            <ol className="relative grid gap-4 sm:grid-cols-5 sm:gap-3">
              {rolloutTimeline.map((step) => (
                <li key={step.iso} className="relative flex gap-3 sm:block">
                  <span
                    aria-hidden="true"
                    className={`mt-1 block h-3 w-3 flex-none rounded-full sm:mb-3 sm:mt-0 ${step.live ? "bg-green-400" : "border-2 border-yellow-400 bg-background"}`}
                  />
                  <span className="block min-w-0">
                    <time dateTime={step.iso} className={`block text-xs font-semibold ${step.live ? "text-green-400" : "text-yellow-400"}`}>
                      {step.date}
                    </time>
                    <span className="block font-medium">{step.title}</span>
                    <span className="block text-sm text-muted-foreground">{step.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-muted-foreground">
              All five steps are live. Developers also added it to the Metro Redux games (Oct 22), Assetto Corsa Rally (Nov 19) and Assetto Corsa EVO (Dec 9). RTX 40 still has no DLSS 5 date.
            </p>
          </figure>

          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-sm">
              <caption className="sr-only">Hardware support for each live DLSS 5 game</caption>
              <thead className="bg-muted/40">
                <tr>
                  <th scope="col" className="w-[34%] px-3 py-3 text-left font-semibold sm:px-4">Game</th>
                  {hardwareColumns.map((column) => (
                    <th key={column} scope="col" className="px-1 py-3 text-center text-xs font-semibold sm:px-4 sm:text-sm">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {liveGames.map((game) => (
                  <tr key={game.title} className="border-t border-border/70">
                    <th scope="row" className="px-3 py-3 text-left font-medium sm:px-4">
                      {game.href ? (
                        <Link href={game.href} className="inline-flex min-h-11 items-center text-blue-400 hover:underline">{game.title}</Link>
                      ) : (
                        game.title
                      )}
                    </th>
                    {game.support.map((value, index) => (
                      <td key={hardwareColumns[index]} className={`px-1 py-3 text-center sm:px-4 ${SUPPORT_LABEL[value].className}`}>
                        <span aria-hidden="true">{SUPPORT_LABEL[value].symbol}</span>
                        <span className="sr-only">{SUPPORT_LABEL[value].text}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border/70 px-3 py-2 text-xs text-muted-foreground sm:px-4">
              ✓ supported · — not supported · ? not confirmed by NVIDIA for this game. GeForce NOW
              needs an Ultimate membership and a supported region.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {setupCards.map((card) => (
              <div key={card.title} className="rounded-lg border border-border p-4">
                <h3 className="mb-2 font-semibold">How to turn it on: {card.title}</h3>
                <p className="text-sm leading-relaxed text-foreground/80">{card.path}</p>
                <p className="mt-2 text-sm text-muted-foreground">{card.toggle}</p>
                <p className="text-sm text-muted-foreground">{card.driver}</p>
                {card.href.startsWith("/") ? (
                  <Link href={card.href} className="mt-1 inline-flex min-h-11 items-center text-sm text-blue-400 hover:underline">{card.linkLabel} →</Link>
                ) : (
                  <a href={card.href} className="mt-1 inline-flex min-h-11 items-center text-sm text-blue-400 hover:underline">{card.linkLabel} →</a>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Sources: <a href={NBA_SUPPORT} className="text-blue-400 hover:underline">2K setup guide</a>,{" "}
            <a href={HOGWARTS_SUPPORT} className="text-blue-400 hover:underline">WB Games support</a>,{" "}
            <a href={NVIDIA_NOVEMBER_UPDATE} className="text-blue-400 hover:underline">NVIDIA Hogwarts Legacy article</a>,{" "}
            <a href={NVIDIA_WAR_THUNDER} className="text-blue-400 hover:underline">NVIDIA War Thunder article</a>,{" "}
            <a href="https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/" className="text-blue-400 hover:underline">NVIDIA GFN Thursday (Nov 26)</a>,{" "}
            <a href="https://warthunder.com/en/game/changelog/current/1915" className="text-blue-400 hover:underline">War Thunder Eagle&apos;s Shadow changelog</a>,{" "}
            <a href="https://warthunder.com/en/game/changelog/current/1924" className="text-blue-400 hover:underline">War Thunder patch 2.61.0.42</a>,{" "}
            <a href="https://www.nvidia.com/en-us/geforce/news/warhammer-40000-dawn-of-war-4-geforce-rtx-spark-game-ready-driver/" className="text-blue-400 hover:underline">NVIDIA 621.24 driver</a>,{" "}
            <a href="https://www.dsogaming.com/articles/where-winds-meet-has-the-best-official-dlss-5-implementation/" className="text-blue-400 hover:underline">DSOGaming on Where Winds Meet</a>,{" "}
            <a href="https://en.gamegpu.com/test-gpu/action-fps-tps/where-winds-meet-benchmarki-videokart-geforce-rtx-50-s-dlss-5" className="text-blue-400 hover:underline">GameGPU benchmarks</a>.
          </p>
        </section>

        <div className="mb-10">
          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
            placement="en-games-tracker"
            locale="en"
            heading="Ready to play DLSS 5 games? Compare RTX 50 cards or GeForce NOW Ultimate"
          />
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Announced DLSS 5 games so far</h2>
          <p className="text-foreground/80 leading-relaxed mb-5">
            The table below uses NVIDIA&apos;s announcement as the source of truth. The
            important distinction is between announced and playable. On December 26 we checked every title against{" "}
            <a href="https://www.nvidia.com/en-us/geforce/news/nvidia-rtx-games-engines-apps/" className="text-blue-400 hover:underline">NVIDIA&apos;s RTX games list</a>{" "}
            (updated December 10): it marks four of the eight live games with 3D-Guided Neural Rendering. The other four come from their developers. The newest
            announcement is Atomic Heart: The CUBE, which has no release date. Platform means the DLSS 5 path, not
            every platform on which the base game is sold.
            Looking for a game that is not listed? See{" "}
            <Link href="/games/cyberpunk-2077-dlss-5" className="text-blue-400 hover:underline">Cyberpunk 2077, GTA, Skyrim and The Witcher 3</Link>:
            none has official DLSS 5.
          </p>

          <p className="mb-2 text-sm text-muted-foreground">Swipe horizontally to see platform, driver, and source details. Keyboard users can focus the table and use the arrow keys.</p>
          <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label="DLSS 5 games table, scroll horizontally for details">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th scope="col" className="sticky left-0 z-10 bg-background px-4 py-3 text-left font-semibold">Game / publisher</th>
                  <th className="px-4 py-3 text-left font-semibold">Evidence level</th>
                  <th className="px-4 py-3 text-left font-semibold">Platform / GPU</th>
                  <th className="px-4 py-3 text-left font-semibold">Patch / driver</th>
                  <th className="px-4 py-3 text-left font-semibold">Official evidence / checked</th>
                </tr>
              </thead>
              <tbody>
                {announcedGames.map((game, index) => (
                  <tr
                    key={game.title}
                    className={`border-b border-border/50 ${index % 2 ? "bg-muted/15" : ""}`}
                  >
                    <td className="sticky left-0 z-10 bg-background px-4 py-3 font-medium">
                      {game.href ? (
                        <Link href={game.href} className="text-blue-400 hover:underline">
                          {game.title}
                        </Link>
                      ) : (
                        game.title
                      )}
                      <p className="mt-1 text-xs font-normal text-muted-foreground">{game.publisherSignal}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs ${
                          game.status === "Live on RTX 50"
                            ? "border-green-500/30 bg-green-500/10 text-green-300"
                            : game.status.startsWith("Scheduled")
                              ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                              : "border-yellow-500/30 bg-yellow-500/10 text-yellow-300"
                        }`}
                      >
                        {game.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {game.title === "NBA 2K27" ? "Local PC: RTX 50 desktop/laptop and RTX Spark laptops. GeForce NOW has separate tier, region, and rig requirements." : game.platform ?? "PC integration announced; final per-game GPU requirements not verified."}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {game.title === "NBA 2K27" ? "Launch driver: 616.64 WHQL; newest found: 621.47 WHQL (December 1). Faster October model live from October 16. Update through your game store." : game.patch ?? "A public Neural Rendering patch and game-specific driver path have not been verified here."}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <a href={game.title === "NBA 2K27" ? NBA_SUPPORT : game.source ?? NVIDIA_ANNOUNCEMENT} className="text-blue-400 hover:underline">{game.title === "NBA 2K27" ? "2K setup guide" : game.sourceLabel ?? (game.source ? "NVIDIA October update" : "NVIDIA announcement")}</a>
                      {game.title === "NBA 2K27" && <> · <a href={NBA_DRIVER} className="text-blue-400 hover:underline">Driver note</a></>}
                      <p className="mt-1"><time dateTime={CHECKED_ON}>{formatCheckedDate(CHECKED_ON)}</time></p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-lg border border-border p-5">
            <h2 className="text-2xl font-bold mb-3">Release timing</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                The date answer is split: eight games are available on RTX 50 cards, while the other named titles still need their own public
                updates before this tracker marks them live.
              </p>
              <p>
                The October 2026 update changed the near-term calendar. NVIDIA&apos;s new
                Neural Rendering model reached NBA 2K27 on October 16 for RTX 50 GPUs, RTX
                Spark laptops, and GeForce NOW. NVIDIA says it costs about half the GPU time
                of the September model. Hogwarts Legacy got DLSS 5 on November 5, War Thunder on
                November 12, and Where Winds Meet on November 23, all with the new
                model by default. RTX Remix 1.6 added DLSS 5 in October for modders, and NVIDIA turned it on in{" "}
                <a href="https://www.nvidia.com/en-us/geforce/news/remix-1-6-dlss-5-comfyui-2-0-minecraft-rtx-beta/" className="text-blue-400 hover:underline">Portal with RTX and the Half-Life 2 RTX demo</a>:
                press Alt+X, open Developer Settings Menu and expand DLSS 3D-Guided Neural Rendering. Other Remix mods
                depend on their authors, and the original games do not get DLSS 5. RTX 40 still has no date.
              </p>
              <p>
                For players, the practical release checklist is: a supported game build, a
                compatible NVIDIA driver, the right GPU feature tier, and an in-game setting
                exposed by the developer.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-5">
            <h2 className="text-xl font-bold mb-3">Preview examples</h2>
            <p className="text-sm text-foreground/80 leading-relaxed mb-3">
              NVIDIA has shown or named these titles and demos around the DLSS 5 rollout:
            </p>
            <ul className="space-y-2 text-sm text-foreground/80">
              {previewExamples.map((example) => (
                <li key={example} className="flex gap-2">
                  <span className="text-blue-400">-</span>
                  <span>{example}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-10 rounded-lg border border-border p-5">
          <h2 className="text-2xl font-bold mb-4">How this tracker verifies a game</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <h3 className="font-semibold mb-1">1. Announcement</h3>
              <p className="text-sm text-muted-foreground">
                NVIDIA or the studio names the game in public material.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">2. Patch notes</h3>
              <p className="text-sm text-muted-foreground">
                The game publisher documents the exact feature in an update.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">3. Driver path</h3>
              <p className="text-sm text-muted-foreground">
                NVIDIA App or driver notes expose the required support path.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">4. Player setting</h3>
              <p className="text-sm text-muted-foreground">
                The graphics menu shows the mode and compatible hardware behavior.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10 space-y-4 text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground">
            What DLSS 5 support means in a game
          </h2>
          <p>
            DLSS 5 is not just another frame-rate label. NVIDIA describes it as a real-time
            3D-guided neural rendering layer that uses a game&apos;s frame data to enhance
            lighting and materials while staying anchored to the source scene.
          </p>
          <p>
            That is why developer control matters. NVIDIA says studios can tune intensity,
            color grading, and masks, which should help artists decide where the effect belongs
            instead of applying one global look everywhere.
          </p>
          <p>
            The useful question for each game is not just &quot;is it on the list?&quot; It is
            whether the implementation preserves the game&apos;s art direction, avoids motion
            artifacts, exposes clear settings, and performs well on the GPUs NVIDIA supports
            at launch.
          </p>
        </section>

        <section className="mb-10 rounded-lg border border-border p-5">
          <h2 className="text-2xl font-bold mb-4">How to read game support vs GPU support</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <h3 className="font-semibold mb-1">Game support</h3>
              <p className="text-sm text-muted-foreground">
                The developer has integrated or plans to integrate the feature into a game.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">GPU support</h3>
              <p className="text-sm text-muted-foreground">
                Your card has the hardware and driver path needed for that feature tier.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Per-game settings</h3>
              <p className="text-sm text-muted-foreground">
                The graphics menu may expose only specific modes depending on the title.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Related checks</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md border border-border p-4 hover:border-blue-400 transition-colors"
              >
                <div className="font-semibold mb-1">{link.title}</div>
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </Link>
            ))}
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
            ,{" "}
            <a
              href="https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/"
              className="text-blue-400 hover:underline"
            >
              NBA 2K27 Game Ready Driver note
            </a>{" "}
            and{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/technologies/dlss/"
              className="text-blue-400 hover:underline"
            >
              NVIDIA DLSS hardware table
            </a>
            . This page avoids treating preview footage as final behavior because drivers,
            game patches, settings, and GPU support can differ by title.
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
            Checking a card before you wait for a specific game patch?
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-md transition-colors"
          >
            Back to GPU Checker
          </Link>
        </div>
        <ArticleTrustBlock reviewedAt={CHECKED_ON} />
      </main>
    </>
  );
}
