import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import VideoEmbed from "@/components/VideoEmbed";
import { OG_IMAGE_EN } from "@/lib/og-image";

const title = "DLSS 5 Download & Setup: Drivers, Games and GPU Requirements";
const description = "There is no DLSS 5 installer or APK. How to turn on DLSS 5: driver, game update, where the setting is in each game, and fixes when it is missing or greyed out.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/dlss-5-download",
    languages: {
      en: "https://www.dlss5.net/dlss-5-download",
      "pt-BR": "https://www.dlss5.net/pt/como-ativar-dlss-5",
      de: "https://www.dlss5.net/de/dlss-5-aktivieren",
      fr: "https://www.dlss5.net/fr/comment-activer-dlss-5",
      "x-default": "https://www.dlss5.net/dlss-5-download",
    },
  },
  openGraph: { images: [OG_IMAGE_EN], title, description, type: "article", url: "https://www.dlss5.net/dlss-5-download" },
  twitter: { card: "summary", title, description },
};


const REVIEWED = "2026-12-26";
const NVIDIA_HOGWARTS = "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/";
const NVIDIA_WAR_THUNDER = "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/";
const WT_EAGLES_SHADOW = "https://warthunder.com/en/game/changelog/current/1915";
const GAMEGPU_WT = "https://en.gamegpu.com/test-gpu/action-fps-tps/war-thunder-benchmarki-videokart-geforce-rtx-50-s-dlss-5";
const NVIDIA_621_24 = "https://www.nvidia.com/en-us/geforce/news/warhammer-40000-dawn-of-war-4-geforce-rtx-spark-game-ready-driver/";

const gameSettings = [
  {
    game: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    since: "September 3, 2026",
    path: "Features → Video Settings → DLSS Neural Rendering",
    toggle: "F9",
    driver: "616.64 WHQL or newer",
  },
  {
    game: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    since: "November 5, 2026",
    path: "Game Settings → Display Settings → Upscale Type: NVIDIA DLSS → Neural Rendering",
    toggle: "Shift+Alt+B",
    driver: "621.14 WHQL or newer",
  },
  {
    game: "War Thunder",
    href: "/games/war-thunder-dlss-5",
    since: "November 11, 2026",
    path: "Settings → Graphics → Display → Neural Rendering",
    toggle: "F9",
    driver: "621.14 WHQL or newer",
  },
  {
    game: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    since: "November 23, 2026 (November 24 outside North America)",
    path: "Update the game, then turn on Neural Rendering in the graphics settings",
    toggle: "Not documented",
    driver: "621.24 WHQL or newer",
  },
];

/** Shipped by their developers, but missing from NVIDIA's own DLSS 5 game list on December 26, 2026. */
const developerGames = [
  {
    game: "Metro 2033 Redux and Metro: Last Light Redux",
    since: "October 22, 2026",
    path: "Video settings: set the upscaler to DLSS, then turn on DLSS-NR",
    source: "https://www.tweaktown.com/news/114252/metro-2033-redux-adds-official-dlss-5-support-as-part-of-its-next-gen-update/index.html",
    sourceLabel: "TweakTown",
  },
  {
    game: "Assetto Corsa Rally",
    since: "November 19, 2026",
    path: "Graphics settings. The studio's notes confirm the feature but not the exact menu",
    source: "https://framesgames.com/dlss-5-assetto-corsa-rally/",
    sourceLabel: "FramesGames",
  },
  {
    game: "Assetto Corsa EVO",
    since: "December 9, 2026",
    path: "Graphics settings → Neural Rendering section, with seven adjustable options",
    source: "https://framesgames.com/dlss-5-assetto-corsa-evo/",
    sourceLabel: "FramesGames",
  },
];

const startingPoints = [
  { have: "RTX 50 PC or laptop", answer: "You can use it now", text: "Update the driver and the game, then follow the four steps below.", href: "#setup-steps", link: "See the steps", tone: "border-green-500/40 bg-green-500/5" },
  { have: "RTX 40", answer: "Planned, no date", text: "NVIDIA has promised support. Until then, stream it or use DLSS 4.5.", href: "/dlss-5-rtx-40-series", link: "RTX 40 status", tone: "border-orange-500/40 bg-orange-500/5" },
  { have: "RTX 30, RTX 20, GTX, AMD or Intel", answer: "Only by streaming", text: "GeForce NOW Ultimate runs the game on an NVIDIA server for you.", href: "#other-gpus", link: "Your options", tone: "border-blue-400/40 bg-blue-400/5" },
  { have: "Phone, tablet or Mac", answer: "Only by streaming", text: "There is no app or APK. GeForce NOW plays the PC version on your screen.", href: "/dlss-5-mobile", link: "DLSS 5 on mobile", tone: "border-blue-400/40 bg-blue-400/5" },
];

const workingChecks = [
  { t: "Stand still and toggle it", d: "Use the game's shortcut, or change the setting in the menu, while looking at the same spot. Wet ground, metal, skin and shadows under objects change first." },
  { t: "Watch the frame rate", d: "Turn Frame Generation off and look at the FPS counter. A clear drop when you switch Neural Rendering on means it is running. No change at all means it is not." },
  { t: "Do not go by the DLSS version", d: "A menu that says DLSS 4.5 or shows Quality and Performance modes is about upscaling. DLSS 5 has its own switch, usually called Neural Rendering or DLSS-NR." },
];

const setupSteps = [
  { n: "1", t: "Check the GPU", d: "RTX 50 desktop or laptop, or an RTX Spark laptop." },
  { n: "2", t: "Update the driver", d: "NVIDIA App or nvidia.com. 621.47 WHQL was the newest we found on December 22." },
  { n: "3", t: "Update the game", d: "Through Steam, Epic or the store you bought it from." },
  { n: "4", t: "Turn it on in-game", d: "The option is in the game's graphics menu, not in the NVIDIA App." },
];

const troubleshooting = [
  {
    issue: "No Neural Rendering option at all",
    fix: "The game has no live DLSS 5 update, the game has not finished updating, or the PC is not an RTX 50 / RTX Spark system. Check those three before anything else.",
  },
  {
    issue: "Option is greyed out on an RTX 50 PC",
    fix: "In some games Neural Rendering is a sub-option of DLSS: first set the upscaler to NVIDIA DLSS (Hogwarts Legacy calls it Upscale Type). Then update the driver and restart the game.",
  },
  {
    issue: "Greyed out on a gaming laptop",
    fix: "The game may be running on the integrated GPU. In Windows Settings → System → Display → Graphics, set the game to High performance, or switch the laptop to its discrete-GPU mode, then relaunch.",
  },
  {
    issue: "It turned on, but the frame rate dropped",
    fix: "That is expected: Neural Rendering costs GPU time. Lowering the DLSS mode helps less than you expect, because DLSS 5 works on the full-size picture after upscaling. Lower the output resolution first, for example from 4K to 1440p. Then add Frame Generation if you want a smoother picture.",
  },
  {
    issue: "Faces or materials look wrong to you",
    fix: "Toggle it with the game's hotkey (F9 in NBA 2K27 and War Thunder, Shift+Alt+B in Hogwarts Legacy) in the same scene. It is optional; turning it off does not affect your other DLSS settings.",
  },
  {
    issue: "You have an RTX 40, RTX 30 or AMD card",
    fix: "No setting will appear on local hardware. RTX 40 is planned with no date. Use GeForce NOW Ultimate to play supported games with DLSS 5 from the cloud.",
  },
];

const faqItems = [
  {
    question: "Is there a DLSS 5 download?",
    answer:
      "There is no separate DLSS 5 installer. You get it by installing a current NVIDIA Game Ready driver and updating a game that has shipped DLSS 5, such as NBA 2K27, Hogwarts Legacy or War Thunder. Any site offering a standalone DLSS 5 download is not NVIDIA.",
  },
  {
    question: "How do I turn on DLSS 5?",
    answer:
      "On an RTX 50 or RTX Spark PC, update the driver and the game, open the game's graphics settings, select NVIDIA DLSS as the upscaler where the game asks for it, and switch on Neural Rendering. The menu name differs per game.",
  },
  {
    question: "Is there a DLSS 5 APK for Android or a version for phones?",
    answer:
      "No. DLSS 5 runs only on NVIDIA RTX 50 GPUs inside Windows PC games. A file called a DLSS 5 APK is not from NVIDIA and should not be installed. On a phone or tablet, the only official way to see DLSS 5 is streaming a supported game through GeForce NOW Ultimate.",
  },
  {
    question: "Can I download DLSS 5 for PS5, Xbox or Mac?",
    answer:
      "No. PS5 and Xbox use AMD graphics, and Macs use Apple graphics, so none of them can run DLSS locally. A Mac can stream a supported game with DLSS 5 through GeForce NOW Ultimate.",
  },
  {
    question: "Do I need the NVIDIA App to use DLSS 5?",
    answer:
      "No. The NVIDIA App is a convenient way to install the driver, but you can also download the driver from nvidia.com. DLSS 5 itself is switched on inside each game, not in the NVIDIA App.",
  },
];

export default function Dlss5DownloadPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to enable DLSS 5",
    step: setupSteps.map((step) => ({ "@type": "HowToStep", name: step.t, text: step.d })),
  };

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
    <main className="max-w-4xl mx-auto px-4 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">DLSS 5 Checker</Link> / Download and setup
      </nav>
      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">How to download and enable DLSS 5</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Get the driver from NVIDIA and the DLSS 5 integration through a supported game.
          For official local use, you currently need an RTX 50 desktop or laptop GPU or an RTX Spark laptop.
          NBA 2K27, Hogwarts Legacy, War Thunder and Where Winds Meet have it now, and so do four
          games NVIDIA does not list: two Metro Redux games, Assetto Corsa Rally and Assetto Corsa EVO.
          There is no universal official installer that adds Neural Rendering to every game.
          This is an independent setup guide, not a download host.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Also in{" "}
          <Link href="/pt/como-ativar-dlss-5" lang="pt-BR" className="text-blue-400 hover:underline">Português</Link>
          {" · "}
          <Link href="/de/dlss-5-aktivieren" lang="de" className="text-blue-400 hover:underline">Deutsch</Link>
        </p>
      </header>

      <section className="mb-10" aria-labelledby="start-heading">
        <h2 id="start-heading" className="mb-3 text-2xl font-bold">How to get DLSS 5 on what you own</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {startingPoints.map((item) => (
            <li key={item.have} className={`rounded-xl border p-4 ${item.tone}`}>
              <p className="text-sm text-muted-foreground">{item.have}</p>
              <p className="mt-0.5 text-lg font-semibold">{item.answer}</p>
              <p className="mt-1 leading-relaxed text-foreground/80">{item.text}</p>
              <Link href={item.href} className="mt-1 inline-flex min-h-11 items-center text-blue-400 hover:underline">{item.link}</Link>
            </li>
          ))}
        </ul>
      </section>

      <figure id="setup-steps" className="mb-10 scroll-mt-24" aria-labelledby="setup-flow-caption">
        <figcaption id="setup-flow-caption" className="mb-3 text-lg font-bold">DLSS 5 setup in four steps</figcaption>
        <ol className="grid gap-3 sm:grid-cols-4">
          {setupSteps.map((step) => (
            <li key={step.n} className="relative rounded-lg border border-border bg-muted/20 p-4">
              <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-green-500 font-bold text-black" aria-hidden="true">{step.n}</span>
              <span className="block font-semibold">{step.t}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{step.d}</span>
            </li>
          ))}
        </ol>
      </figure>

      <section id="game-settings" className="mb-10 scroll-mt-24">
        <h2 className="text-2xl font-bold mb-3">Where to turn on DLSS 5 in each game</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Every game names and places the setting differently. These four are on
          NVIDIA&apos;s own DLSS 5 list, checked December 26, 2026. The paths come from NVIDIA&apos;s <a href={NVIDIA_HOGWARTS} className="text-blue-400 hover:underline">Hogwarts Legacy</a> and{" "}
          <a href={NVIDIA_WAR_THUNDER} className="text-blue-400 hover:underline">War Thunder</a> articles,{" "}
          <a href={WT_EAGLES_SHADOW} className="text-blue-400 hover:underline">Gaijin&apos;s Eagle&apos;s Shadow changelog</a>, and each publisher&apos;s instructions. The F9 shortcut in War Thunder is from{" "}
          <a href={GAMEGPU_WT} className="text-blue-400 hover:underline">GameGPU&apos;s test</a>.
        </p>
        <div className="space-y-3">
          {gameSettings.map((g) => (
            <div key={g.game} className="rounded-lg border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">
                  {g.href ? <Link href={g.href} className="text-blue-400 hover:underline">{g.game}</Link> : g.game}
                </h3>
                <span className="text-xs text-muted-foreground">{g.since}</span>
              </div>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-muted-foreground">Menu</dt><dd>{g.path}</dd>
                <dt className="text-muted-foreground">Toggle</dt><dd>{g.toggle}</dd>
                <dt className="text-muted-foreground">Driver</dt><dd>{g.driver}</dd>
              </dl>
            </div>
          ))}
        </div>
        <h3 className="mb-2 mt-7 text-xl font-semibold">More games that already have the setting</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Their developers added DLSS 5 without a place on NVIDIA&apos;s list. You need an RTX 50 card here too. We found no
          published minimum driver, so install the newest one.
        </p>
        <div className="space-y-3">
          {developerGames.map((g) => (
            <div key={g.game} className="rounded-lg border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-semibold">{g.game}</h4>
                <span className="text-xs text-muted-foreground">{g.since}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{g.path}</p>
              <p className="mt-1 text-xs text-muted-foreground">Source: <a href={g.source} className="text-blue-400 hover:underline">{g.sourceLabel}</a></p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The full list of announced games is on the <Link href="/dlss-5-games" className="text-blue-400 hover:underline">DLSS 5 games tracker</Link>.
        </p>
      </section>

      <section id="is-it-on" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-2xl font-bold">How to tell if DLSS 5 is really on</h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {workingChecks.map((check, index) => (
            <li key={check.t} className="rounded-lg border border-border p-4">
              <h3 className="font-semibold">{index + 1}. {check.t}</h3>
              <p className="mt-1 leading-relaxed text-foreground/80">{check.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <VideoEmbed
        id="GPCM-PHjmWw"
        title="Hogwarts Legacy | DLSS 5 Launch Trailer"
        channel="NVIDIA GeForce"
        caption="NVIDIA's launch trailer shows the kind of lighting and material change to look for after you switch Neural Rendering on."
      />

      <section className="mb-10 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Use the official download channels</h2>
        <p>
          Open the <a href="https://www.nvidia.com/en-us/software/nvidia-app/" className="text-blue-400 hover:underline">NVIDIA App</a> to
          install the current compatible Game Ready driver, or choose your GPU and operating system on the{" "}
          <a href="https://www.nvidia.com/en-us/drivers/" className="text-blue-400 hover:underline">NVIDIA driver download page</a>.
          Update the game through the store where you own it. A driver update alone does not add an integration the game has not shipped.
        </p>
        <p>
          NVIDIA identified 616.64 WHQL as the NBA 2K27 launch driver in its{" "}
          <a href="https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/" className="text-blue-400 hover:underline">release instructions</a>.
          Treat that number as a launch reference, not a claim that it remains the newest driver.
          Hogwarts Legacy and War Thunder need 621.14 WHQL, and Where Winds Meet needs{" "}
          <a href={NVIDIA_621_24} className="text-blue-400 hover:underline">621.24 WHQL</a>. The newest one we found on December 22, 2026 is 621.47 WHQL (December 1), and it is newer than all four of these minimums.
          Check the current driver notes for your GPU before installing an older package from a search result.
        </p>
        <p>
          <strong>Windows 10 users:</strong> NVIDIA&apos;s driver page still lists Windows 10
          64-bit and Windows 11 for Game Ready 621.47 WHQL (December 1, 2026), so current drivers
          install on Windows 10. That only means a driver is available; it does not promise that
          every game runs DLSS 5 on Windows 10, so also check the game&apos;s own Windows requirement.
        </p>
        <p>
          You do not need a separate download for NVIDIA&apos;s faster October DLSS 5 model. NVIDIA
          says it arrived through the NBA 2K27 update on October 16 and is the default for newer
          DLSS 5 games such as Hogwarts Legacy, which got DLSS 5 on November 5. Keep the game and driver updated.
        </p>
      </section>

      <section className="mb-10 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Check three things before troubleshooting</h2>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>GPU:</strong> confirm the exact card or Laptop GPU. RTX 50 is supported; RTX 40 is planned without a published release date. RTX 20/30, GTX, AMD and Intel are outside current official local support. Check the <Link href="/dlss-5-supported-cards" className="text-blue-400 hover:underline">hardware list</Link>.</li>
          <li><strong>Game:</strong> find a released integration, not only an announcement or a mod video. Our <Link href="/dlss-5-games" className="text-blue-400 hover:underline">games list</Link> separates available titles from announced support.</li>
          <li><strong>Driver and game update:</strong> finish both installations, restart if the installer requests it, and relaunch the game. Record the driver version and game build if you need support.</li>
        </ol>
        <p>
          A Ryzen processor does not make a PC incompatible: the graphics card is the relevant device here.
          Conversely, an RTX sticker does not mean every DLSS feature is supported on that generation.
        </p>
      </section>

      <section className="mb-10 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Find the setting inside the game</h2>
        <p>
          In NBA 2K27, the option is named <strong>DLSS Neural Rendering</strong>.
          The <a href="https://support.nba2k.com/hc/en-us/articles/55077998389267-NBA-2K27-NVIDIA-DLSS-5" className="text-blue-400 hover:underline">2K instructions</a> place
          it under Features → Video Settings. Super Resolution, Frame Generation and Reflex have separate controls.
          For the complete menu route, F9 toggle and missing-option checks, use our{" "}
          <Link href="/games/nba-2k27-dlss-5" className="text-blue-400 hover:underline">NBA 2K27 setup guide</Link>.
        </p>
        <p>
          If the option is absent or greyed out, start with the three checks above.
          Finding a Super Resolution dropdown does not establish Neural Rendering support.
          Avoid replacing game DLLs just to make a missing official menu appear.
        </p>
        <p>
          Compare the same scene with Neural Rendering on and off while keeping resolution and other DLSS settings fixed.
          Choose the balance you prefer; 2K explicitly allows disabling the feature when its performance cost affects play.
          We have not run a hardware benchmark for this guide.
        </p>
      </section>

      <section className="mb-10 space-y-4 leading-relaxed text-foreground/80">
        <h2 id="other-gpus" className="scroll-mt-24 text-2xl font-bold text-foreground">What about older GPUs, cloud play and mods?</h2>
        <p>
          The <a href="https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/" className="text-blue-400 hover:underline">NVIDIA FAQ</a> describes
          a future RTX 40 expansion. A download cannot turn that plan into current official support.
          Community injectors and DLL replacements are separate, experimental paths; we have not tested them and do not host their binaries.
          Read our <Link href="/dlss-5-mods#tool-forall" className="text-blue-400 hover:underline">DLSS 5 for All, Swapper and mod risk guide</Link> before running any unofficial pack.
        </p>
        <p>
          A compatible GeForce NOW session can provide cloud access without a local RTX 50.
          It depends on Ultimate membership, a supported game and an RTX 5080 cloud rig; region and operator availability matter.
          Our <Link href="/dlss-5-amd" className="text-blue-400 hover:underline">AMD and cloud-access guide</Link> explains those conditions.
          For the difference between Neural Rendering and the 4.5 performance features, read{" "}
          <Link href="/dlss-5-vs-dlss-4-5" className="text-blue-400 hover:underline">DLSS 5 vs DLSS 4.5</Link>.
        </p>
        <UpgradeOptionsCard
          gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "unsupported" }}
          placement="en-download-guide"
          locale="en"
          heading="No local RTX 50 GPU? Stream DLSS 5 on GeForce NOW or compare RTX 50 cards"
        />
      </section>

      <section className="mb-10 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Claims to be careful about</h2>
        <p>
          Searches for a DLSS 5 download return a mix of official pages, video guides, and tools
          that use the DLSS 5 name. These are the claims we see most often, and how they compare
          with NVIDIA&apos;s documentation:
        </p>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <strong>&quot;Swap the DLSS DLL to unlock DLSS 5.&quot;</strong> Neural Rendering needs
            the game&apos;s own integration and a menu option the developer exposes. Replacing a
            DLL in a game without that integration does not add the setting, and files from
            unofficial download sites are a security risk.
          </li>
          <li>
            <strong>&quot;Works on RTX 20, 30, and 40 cards.&quot;</strong> Some third-party
            optimizer and overlay tools list older RTX cards next to the DLSS 5 name. That refers
            to their own processing, not to NVIDIA&apos;s Neural Rendering. NVIDIA&apos;s official
            local support is RTX 50 and RTX Spark; RTX 40 is planned without a date.
          </li>
          <li>
            <strong>&quot;DLSS 5 runs at 250+ FPS.&quot;</strong> NVIDIA&apos;s headline numbers
            include 6X Multi Frame Generation. With frame generation off, independent tests of the
            launch model measured roughly half the frame rate or less with Neural Rendering on. See the{" "}
            <Link href="/dlss-5-system-requirements#benchmarks" className="text-blue-400 hover:underline">
              published test summary
            </Link>
            .
          </li>
          <li>
            <strong>&quot;Update your driver and DLSS 5 appears in every game.&quot;</strong> The
            driver is only one of three requirements. The game needs its own DLSS 5 update, and
            only the games listed above have one as of December 26, 2026.
          </li>
        </ul>
        <p>
          If the option is greyed out on a supported RTX 50 PC, the most common causes reported in
          video guides and forums match the three checks above: an outdated driver, a game update
          that has not finished, or a laptop running the game on its integrated GPU. Fix those in
          that order before reinstalling anything.
        </p>
      </section>
      <section id="troubleshooting" className="mb-10 scroll-mt-24">
        <h2 className="text-2xl font-bold mb-3">DLSS 5 not showing or greyed out? Fixes by symptom</h2>
        <div className="space-y-3">
          {troubleshooting.map((t) => (
            <details key={t.issue} className="group rounded-lg border border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold hover:bg-muted/30 [&::-webkit-details-marker]:hidden">
                <span>{t.issue}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-foreground/80">{t.fix}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="other-devices" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">DLSS 5 on Android, PS5, Mac or as an APK?</h2>
        <p>
          There is no DLSS 5
          app for Android or iPhone, and no version for PS5, Xbox or Mac: DLSS runs on NVIDIA RTX GPUs inside PC games.
          Treat any DLSS 5 APK, &quot;mobile DLSS 5&quot; or console installer as unofficial at best and malware at worst.
        </p>
        <p>
          What does work on those devices is streaming. GeForce NOW Ultimate runs supported games on cloud RTX 5080
          servers and sends the picture to a phone, tablet, Mac, Chromebook, TV or handheld. For a phone, see{" "}
          <Link href="/dlss-5-mobile" className="text-blue-400 hover:underline">how to play DLSS 5 games on Android and iPhone</Link>. Our{" "}
          <Link href="/dlss-5-ps5" className="text-blue-400 hover:underline">DLSS 5 on PS5, Mac and phones guide</Link> explains
          each device and the limits, and our{" "}
          <Link href="/dlss-5-price" className="text-blue-400 hover:underline">
            DLSS 5 price and real cost breakdown
          </Link>{" "}
          compares $19.99/mo cloud streaming against RTX 50 GPU upgrade costs. Looking for French setup steps? See{" "}
          <Link href="/fr/comment-activer-dlss-5" lang="fr" className="text-blue-400 hover:underline">
            comment télécharger et activer DLSS 5 (français)
          </Link>
          .
        </p>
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
      <ArticleTrustBlock reviewedAt={REVIEWED} />
    </main>
    </>
  );
}
