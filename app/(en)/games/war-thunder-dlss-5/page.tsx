import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import ComparisonSlider from "@/components/ComparisonSlider";
import FpsChart, { type FpsChartData } from "@/components/FpsChart";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { WAR_THUNDER_COMPARISONS } from "@/lib/comparisons";
import { OG_IMAGE_WAR_THUNDER } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/games/war-thunder-dlss-5";
const TITLE = "War Thunder DLSS 5: How to Turn It On and FPS Cost";
const DESCRIPTION =
  "War Thunder has DLSS 5 on RTX 50 cards. Find the Neural Rendering setting, see on/off images, real FPS from RTX 5060 Ti to 5090, and when to leave it off.";
const CHECKED = "2026-12-26";
const CHECKED_LABEL = "December 26, 2026";

const SOURCES = {
  nvidia: "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/",
  interview: "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-developer-interview/",
  changelog: "https://warthunder.com/en/game/changelog/current/1915",
  modelPatch: "https://warthunder.com/en/game/changelog/current/1924",
  gfn: "https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/",
  gamegpu: "https://en.gamegpu.com/test-gpu/action-fps-tps/war-thunder-benchmarki-videokart-geforce-rtx-50-s-dlss-5",
  pcgh: "https://framesgames.com/dlss-5-war-thunder-pcgh-test/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/games/war-thunder-dlss-5" },
  openGraph: { images: [OG_IMAGE_WAR_THUNDER], title: TITLE, description: DESCRIPTION, type: "article", url: PAGE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_WAR_THUNDER.url] },
};

const quickFacts = [
  { label: "Status", value: "Live since November 11, 2026" },
  { label: "Your PC", value: "RTX 50 or RTX Spark" },
  { label: "No RTX 50?", value: "GeForce NOW Ultimate" },
  { label: "FPS cost", value: "About a third or more" },
];

const jumpLinks = [
  { href: "#turn-on", label: "Turn it on" },
  { href: "#on-off", label: "On vs off" },
  { href: "#fps", label: "FPS by card" },
  { href: "#settings", label: "Best settings" },
  { href: "#battles", label: "In battles" },
  { href: "#faq", label: "FAQ" },
];

const menuPath = ["Settings", "Graphics", "Display", "Neural Rendering"];

const setupSteps = [
  { title: "Update the driver", text: "Install Game Ready Driver 621.14 WHQL or newer from the NVIDIA App or nvidia.com." },
  { title: "Update War Thunder", text: "DLSS 5 arrived with the Eagle's Shadow update, so any current version of the game has it." },
  { title: "Choose DLSS as the upscaler", text: "In the graphics settings, pick an NVIDIA DLSS mode instead of another upscaler." },
  { title: "Turn on Neural Rendering", text: "It has its own switch in the Display section. The DLSS model menu does something else." },
  { title: "Compare in a test drive", text: "Press F9 to flip it on and off in the same spot, then decide if you like the look." },
];

const problems = [
  { issue: "There is no Neural Rendering option", fix: "Gaijin offers it on RTX 50 cards only. An RTX 40, 30 or 20, a Radeon or an Arc card will not show it. On RTX 50, finish the game update and the driver update first." },
  { issue: "It is there but greyed out", fix: "Switch the upscaler to NVIDIA DLSS, then restart the game after a driver update." },
  { issue: "Greyed out on a gaming laptop", fix: "The game may be using the built-in graphics chip. In Windows, open Settings, System, Display, Graphics and set War Thunder to High performance." },
];

/** Average FPS, maximum settings with path tracing, native resolution, no frame generation (GameGPU, November 2026). */
const fpsChart: FpsChartData = {
  caption: "Average FPS at native resolution, maximum settings with path tracing, no generated frames",
  unit: "FPS",
  offLabel: "DLSS 5 off",
  onLabel: "DLSS 5 on",
  rows: [
    { label: "RTX 5060 Ti 16GB, 1080p", off: 70, on: 46 },
    { label: "RTX 5070, 1080p", off: 92, on: 60 },
    { label: "RTX 5060 Ti 16GB, 1440p", off: 46, on: 29 },
    { label: "RTX 5070, 1440p", off: 61, on: 38 },
    { label: "RTX 5090, 4K", off: 79, on: 48 },
  ],
  source: { label: "GameGPU", href: SOURCES.gamegpu },
};

const sixtyFps = [
  { resolution: "1080p", options: [{ gpu: "RTX 5060 Ti 16GB", how: "with DLSS Performance", fps: 65 }, { gpu: "RTX 5070", how: "native", fps: 60 }] },
  { resolution: "1440p", options: [{ gpu: "RTX 5070", how: "with DLSS Performance", fps: 62 }, { gpu: "RTX 5090", how: "native", fps: 92 }] },
  { resolution: "4K", options: [{ gpu: "RTX 5090", how: "with DLSS Performance", fps: 78 }] },
];

/** RTX 5070 Ti at 4K, maximum settings with Ultra ray tracing (PC Games Hardware, November 5, 2026). */
const upscalingTest = [
  { label: "DLSS 5 off, native 4K", fps: 67, bar: "bg-muted-foreground/50" },
  { label: "DLSS 5 off, DLSS Performance", fps: 140, bar: "bg-muted-foreground/50" },
  { label: "DLSS 5 on, native 4K", fps: 32, bar: "bg-blue-400" },
  { label: "DLSS 5 on, DLSS Performance", fps: 43, bar: "bg-blue-400" },
];

const pipeline = [
  { title: "The game draws the frame", text: "Lower DLSS modes make this part cheaper." },
  { title: "DLSS upscales it", text: "The picture becomes full size, for example 4K." },
  { title: "DLSS 5 relights it", text: "It works on the full-size picture, so it costs about the same in every DLSS mode.", highlight: true },
];

const FRAME_MULTIPLIER = 6;

/** NVIDIA's own averages, Ultra preset, path tracing, DLSS 5 on, Multi Frame Generation 6X. */
const nvidiaNumbers = [
  { resolution: "4K", rows: [{ gpu: "RTX 5090", fps: 403 }, { gpu: "RTX 5080", fps: 262 }] },
  { resolution: "1440p", rows: [{ gpu: "RTX 5090", fps: 553 }, { gpu: "RTX 5080", fps: 399 }, { gpu: "RTX 5070 Ti", fps: 333 }] },
  { resolution: "1080p", rows: [{ gpu: "RTX 5070", fps: 321 }, { gpu: "RTX 5060 Ti 16GB", fps: 304 }, { gpu: "RTX 5060", fps: 257 }] },
];

const settingsAdvice = [
  { gpu: "RTX 5060 and 5060 Ti", advice: "Play at 1080p with DLSS Performance. If it still feels slow, turn path tracing off before you give up on DLSS 5." },
  { gpu: "RTX 5070 and 5070 Ti", advice: "1440p with DLSS Performance is the sweet spot. A 5070 Ti ran just under 90 FPS there in PC Games Hardware's test." },
  { gpu: "RTX 5080", advice: "Stay at 1440p for fast battles. NVIDIA's own figures work out to about 67 rendered FPS there and 44 at 4K." },
  { gpu: "RTX 5090", advice: "4K with DLSS Performance averaged 78 FPS with everything at maximum." },
];

const whenToUse = [
  {
    title: "Turn it on for",
    tone: "border-green-500/40 bg-green-500/5",
    heading: "text-green-400",
    items: ["Replays, screenshots and videos", "Test drives and hangar time", "PvE and relaxed Arcade matches", "Rain, mud, streets and interiors, where it changes the most"],
  },
  {
    title: "Leave it off for",
    tone: "border-orange-500/40 bg-orange-500/5",
    heading: "text-orange-300",
    items: ["Realistic and Simulator battles where aim timing matters", "Large open maps and air combat, where you pay the same cost for a small change", "Any setup that falls below 60 real FPS"],
  },
];

const timeline = [
  { date: "Nov 3, 2026", text: "Gaijin explains how it tuned DLSS 5 for War Thunder in an NVIDIA interview, ahead of the Eagle's Shadow update." },
  { date: "Nov 11, 2026", text: "Eagle's Shadow goes live with the Neural Rendering option. NVIDIA's launch article follows on November 12." },
  { date: "Nov 25, 2026", text: "Update 2.61.0.42 switches to a newer AI model. Gaijin says it performs better and slightly changes the final image." },
  { date: "Nov 26, 2026", text: "NVIDIA confirms War Thunder with DLSS 5 on GeForce NOW." },
];

const faqs = [
  {
    question: "Does War Thunder have DLSS 5?",
    answer: "Yes. It has been in the PC game since the Eagle's Shadow update on November 11, 2026. The option is called Neural Rendering and works on GeForce RTX 50 cards, RTX Spark PCs and GeForce NOW Ultimate.",
  },
  {
    question: "How do I turn on DLSS 5 in War Thunder?",
    answer: "Open Settings, Graphics, Display and turn on Neural Rendering. You need an RTX 50 card, driver 621.14 WHQL or newer and the current game version. F9 switches it on and off while you play.",
  },
  {
    question: "Does War Thunder DLSS 5 work on RTX 40 cards?",
    answer: "Not yet. NVIDIA plans DLSS 5 for the RTX 40 series but has given no date. RTX 40 owners can still use DLSS Super Resolution and Frame Generation in War Thunder.",
  },
  {
    question: "How much FPS does DLSS 5 cost in War Thunder?",
    answer: "In GameGPU's test an RTX 5070 fell from 92 to 60 FPS at 1080p and from 61 to 38 FPS at 1440p, and an RTX 5090 fell from 79 to 48 FPS at 4K. That is a loss of 34 to 39 percent. PC Games Hardware measured more than half on an RTX 5070 Ti at 4K.",
  },
  {
    question: "Can DLSS 5 get you banned in War Thunder?",
    answer: "The built-in Neural Rendering option is part of the game, so it is safe to use. Mods that force DLSS 5 onto other cards are different: they inject files into an online game with anti-cheat and could cost you the account.",
  },
  {
    question: "Does DLSS 5 make enemies easier to see?",
    answer: "We found no test that shows an advantage. Gaijin says it tuned the effect to keep each map readable, and PC Games Hardware saw little difference on distant vehicles. The lower frame rate is the more certain effect.",
  },
  {
    question: "Does War Thunder Mobile have DLSS 5?",
    answer: "No. War Thunder Mobile is a separate game for phones, and DLSS needs an NVIDIA RTX card. On a phone you can stream the PC version with DLSS 5 through GeForce NOW Ultimate.",
  },
];

export default function WarThunderDlss5Page() {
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
      image: `https://www.dlss5.net${OG_IMAGE_WAR_THUNDER.url}`,
      about: { "@type": "VideoGame", name: "War Thunder", gamePlatform: "PC", publisher: { "@type": "Organization", name: "Gaijin Entertainment" } },
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "DLSS 5 games", item: "https://www.dlss5.net/dlss-5-games" },
        { "@type": "ListItem", position: 3, name: "War Thunder", item: PAGE_URL },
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
  const maxUpscalingFps = Math.max(...upscalingTest.map((row) => row.fps));

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">DLSS 5 Checker</Link>
        <span className="mx-2">/</span>
        <Link href="/dlss-5-games" className="hover:text-foreground">Games</Link>
        <span className="mx-2">/</span>
        <span>War Thunder</span>
      </nav>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Checked <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          War Thunder DLSS 5: how to turn it on and what it costs
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">War Thunder has official DLSS 5 on RTX 50 graphics cards.</strong>{" "}
          The switch is called Neural Rendering. It adds deeper shadows and more realistic mud, metal and water, but it takes
          a third of your frame rate or more. It suits replays and relaxed matches better than competitive ones.
        </p>
      </header>

      <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickFacts.map((fact) => (
          <div key={fact.label} className="rounded-lg border border-border bg-muted/20 p-4">
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2 text-sm">
        {jumpLinks.map((item) => (
          <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 hover:border-blue-400">
            {item.label}
          </a>
        ))}
      </nav>

      <section id="turn-on" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">How to turn on DLSS 5 in War Thunder</h2>
        <div className="mb-5 rounded-xl border border-blue-400/40 bg-blue-400/5 p-4 sm:p-5">
          <p className="mb-3 text-sm text-muted-foreground">Where to find it</p>
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-semibold">
            {menuPath.map((item, index) => (
              <li key={item} className="flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                <span className={`rounded-md px-3 py-1.5 ${index === menuPath.length - 1 ? "bg-blue-400 text-black" : "bg-muted/50"}`}>{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm">
            In a match, <kbd className="rounded border border-border bg-muted/60 px-2 py-1 font-mono text-sm font-semibold">F9</kbd> flips it on and off.
          </p>
        </div>
        <ol className="space-y-3">
          {setupSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-lg border border-border p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-500 font-bold text-black" aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-foreground/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Sources: <a href={SOURCES.changelog} className="text-blue-400 hover:underline">Gaijin&apos;s Eagle&apos;s Shadow changelog</a> for
          the menu, <a href={SOURCES.gamegpu} className="text-blue-400 hover:underline">GameGPU</a> for the F9 shortcut, which it
          used in a preview version.
        </p>

        <h3 className="mb-3 mt-8 text-xl font-semibold">Option missing or greyed out?</h3>
        <dl className="divide-y divide-border rounded-lg border border-border">
          {problems.map((item) => (
            <div key={item.issue} className="p-4">
              <dt className="font-semibold">{item.issue}</dt>
              <dd className="mt-1 leading-relaxed text-foreground/80">{item.fix}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="on-off" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">War Thunder with DLSS 5 on and off</h2>
        <p className="mb-5 leading-relaxed text-foreground/80">
          Drag the slider. Look under the tank&apos;s tracks and in the folds of the camouflage net first, then at the water
          around the ship.
        </p>
        <div className="space-y-6">
          {WAR_THUNDER_COMPARISONS.map((comparison) => <ComparisonSlider key={comparison.beforeSrc} {...comparison} />)}
        </div>
        <ul className="mt-6 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
          <li><strong className="text-foreground">Biggest change:</strong> overcast weather and rain. Gaijin&apos;s art director names wet surfaces and soft light as the clearest difference.</li>
          <li><strong className="text-foreground">Stays the same:</strong> markings, wear and paint. The studio tuned the effect to keep vehicles <a href={SOURCES.interview} className="text-blue-400 hover:underline">historically accurate</a>.</li>
          <li><strong className="text-foreground">Smallest change:</strong> open maps and distant vehicles, according to PC Games Hardware.</li>
          <li><strong className="text-foreground">Known flaw:</strong> the same testers saw a grainy patch appear for a moment when something moved out from behind a tree.</li>
        </ul>
      </section>

      <section id="fps" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">How many FPS DLSS 5 costs, card by card</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          These are frames the card really rendered. With every setting at maximum, DLSS 5 took 34 to 39 percent.
        </p>
        <FpsChart chart={fpsChart} />

        <h3 className="mb-2 mt-8 text-xl font-semibold">The slowest tested card that reaches 60 FPS with DLSS 5 on</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">Same test, maximum settings with path tracing, no frame generation. Lower settings will run faster.</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {sixtyFps.map((group) => (
            <li key={group.resolution} className="rounded-xl border border-border p-4">
              <h4 className="mb-3 text-lg font-bold">{group.resolution}</h4>
              <ul className="space-y-3">
                {group.options.map((option) => (
                  <li key={option.gpu} className="flex items-center justify-between gap-3">
                    <span className="leading-snug"><span className="font-semibold">{option.gpu}</span><span className="block text-sm text-muted-foreground">{option.how}</span></span>
                    <span className="shrink-0 rounded-md bg-green-500/15 px-2.5 py-1.5 font-semibold tabular-nums text-green-300">{option.fps} FPS</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Source: <a href={SOURCES.gamegpu} className="text-blue-400 hover:underline">GameGPU</a>, tested before release with a
          preview version. Gaijin moved to a faster model on November 25, so the cost may be lower today. We found no retest.
        </p>

        <h3 className="mb-2 mt-8 text-xl font-semibold">Why a lower DLSS mode barely helps</h3>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Normally you switch DLSS to Performance and the frame rate doubles. With DLSS 5 on, an RTX 5070 Ti at 4K only went
          from 32 to 43 FPS.
        </p>
        <figure className="rounded-xl border border-border p-4 sm:p-5">
          <dl className="space-y-3">
            {upscalingTest.map((row) => (
              <div key={row.label}>
                <dt className="text-sm">{row.label}</dt>
                <dd className="mt-1 flex items-center gap-3">
                  <span className="h-3 flex-1" aria-hidden="true"><span className={`block h-3 rounded-sm ${row.bar}`} style={{ width: `${(row.fps / maxUpscalingFps) * 100}%` }} /></span>
                  <span className="w-16 text-right text-sm font-semibold tabular-nums">{row.fps} FPS</span>
                </dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            RTX 5070 Ti, 4K, maximum settings with ray tracing. Test by PC Games Hardware, November 5, 2026, as{" "}
            <a href={SOURCES.pcgh} className="text-blue-400 hover:underline">reported by FramesGames</a>.
          </figcaption>
        </figure>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {pipeline.map((step, index) => (
            <li key={step.title} className={`rounded-lg border p-4 ${step.highlight ? "border-blue-400/60 bg-blue-400/10" : "border-border"}`}>
              <p className="font-semibold">{index + 1}. {step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 leading-relaxed text-foreground/80">
          What does help is a smaller output resolution. The same RTX 5070 Ti ran at just under 90 FPS at 1440p with DLSS
          Performance and DLSS 5 on.
        </p>
      </section>

      <section id="nvidia-numbers" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">What NVIDIA&apos;s 400 FPS figure means</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          NVIDIA&apos;s charts use Multi Frame Generation 6X. Five of every six frames are generated, so the picture looks very
          smooth while the controls respond at the lower number.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {nvidiaNumbers.map((group) => (
            <div key={group.resolution} className="rounded-xl border border-border p-4">
              <h3 className="mb-3 font-bold">{group.resolution}</h3>
              <ul className="space-y-3">
                {group.rows.map((row) => (
                  <li key={row.gpu}>
                    <p className="flex items-baseline justify-between gap-2"><span className="font-medium">{row.gpu}</span><span className="text-sm text-muted-foreground">{row.fps} shown</span></p>
                    <p className="text-sm text-blue-300">about {Math.round(row.fps / FRAME_MULTIPLIER)} rendered</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Source: <a href={SOURCES.nvidia} className="text-blue-400 hover:underline">NVIDIA</a>, Ultra preset with path tracing,
          DLSS Performance at 4K and Quality below. &quot;Rendered&quot; is the NVIDIA figure divided by six. NVIDIA measured an
          offline version and says online results may differ.
        </p>
      </section>

      <section id="settings" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Best War Thunder settings with DLSS 5</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Aim for about 60 rendered FPS first. Then add Frame Generation if you want a smoother picture, starting at 2X. PC
          Games Hardware noticed errors at the screen edges from 4X upwards.
        </p>
        <dl className="divide-y divide-border rounded-lg border border-border">
          {settingsAdvice.map((item) => (
            <div key={item.gpu} className="p-4 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="font-semibold">{item.gpu}</dt>
              <dd className="mt-1 leading-relaxed text-foreground/80 sm:mt-0">{item.advice}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="battles" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Should you use it in battles?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {whenToUse.map((group) => (
            <div key={group.title} className={`rounded-lg border p-5 ${group.tone}`}>
              <h3 className={`mb-3 text-lg font-semibold ${group.heading}`}>{group.title}</h3>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-foreground/90">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-foreground/80">
          <strong className="text-foreground">Stick to the built-in option.</strong> Mods that add DLSS 5 to other cards load
          their own files into the game. War Thunder is an online game with anti-cheat, so that can put your account at risk.{" "}
          <Link href="/dlss-5-mods" className="text-blue-400 hover:underline">What DLSS 5 mods do and where they are unsafe</Link>.
        </p>
      </section>

      <section id="no-rtx-50" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">No RTX 50 card? What you can do</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          War Thunder is free to play, so GeForce NOW Ultimate is the cheapest official way to try it with DLSS 5. NVIDIA{" "}
          <a href={SOURCES.gfn} className="text-blue-400 hover:underline">confirmed it there on November 26</a>. RTX 40 support is
          planned without a date; see <Link href="/dlss-5-rtx-40-series" className="text-blue-400 hover:underline">DLSS 5 on RTX 40</Link>.
          Playing on a phone? Read <Link href="/dlss-5-mobile" className="text-blue-400 hover:underline">DLSS 5 on mobile</Link>.
        </p>
        <UpgradeOptionsCard
          gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "unsupported" }}
          placement="en-war-thunder-guide"
          locale="en"
          heading="Play War Thunder with DLSS 5: stream it or compare RTX 50 cards"
        />
      </section>

      <section id="updates" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">DLSS 5 updates in War Thunder</h2>
        <ol className="space-y-4 border-l-2 border-border pl-5">
          {timeline.map((item) => (
            <li key={item.date} className="relative">
              <span className="absolute -left-[1.7rem] top-1.5 h-3 w-3 rounded-full bg-blue-400" aria-hidden="true" />
              <p className="text-sm font-semibold text-blue-300">{item.date}</p>
              <p className="leading-relaxed text-foreground/80">{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Sources: <a href={SOURCES.nvidia} className="text-blue-400 hover:underline">NVIDIA launch article</a>,{" "}
          <a href={SOURCES.modelPatch} className="text-blue-400 hover:underline">Update 2.61.0.42</a>.
        </p>
      </section>

      <section id="faq" className="mb-12 scroll-mt-24 space-y-5">
        <h2 className="text-2xl font-bold">War Thunder DLSS 5 FAQ</h2>
        {faqs.map((item) => (
          <div key={item.question}>
            <h3 className="mb-1 font-semibold">{item.question}</h3>
            <p className="leading-relaxed text-foreground/80">{item.answer}</p>
          </div>
        ))}
        <p>
          <Link href="/dlss-5-games" className="inline-flex min-h-11 items-center text-blue-400 hover:underline">Open the DLSS 5 games tracker</Link>
        </p>
      </section>

      <ArticleTrustBlock reviewedAt={CHECKED} />
    </main>
  );
}
