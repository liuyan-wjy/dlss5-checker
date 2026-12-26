---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/games/cyberpunk-2077-dlss-5
source_file: app/(en)/games/cyberpunk-2077-dlss-5/page.tsx
sha256_prefix: b656930ee504
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import FpsChart, { addedFrameTime } from "@/components/FpsChart";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { OG_IMAGE_CYBERPUNK } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/games/cyberpunk-2077-dlss-5";
const TITLE = "Cyberpunk 2077 DLSS 5: Is It Supported? Mods, FPS & Settings";
const DESCRIPTION =
  "Cyberpunk 2077 has no official DLSS 5. The clips you see are mods. See what they cost in FPS, what DLSS 4.5 already gives you, and what to turn on per GPU.";
const CHECKED = "2026-12-22";
const CHECKED_LABEL = "December 22, 2026";

const SOURCES = {
  edgerunners: "https://www.cyberpunk.net/en/news/52120/check-out-whats-coming-to-night-city-in-the-edgerunners-2-update-for-cyberpunk-2077",
  patch23: "https://www.cyberpunk.net/en/news/51674/update-2-3-patch-notes",
  nvidia45: "https://www.nvidia.com/en-us/geforce/news/dlss-4-5-cyberpunk-2077-planet-zoo-2-modern-warfare-4/",
  nvidiaList: "https://www.nvidia.com/en-us/geforce/news/dlss5-breakthrough-in-visual-fidelity-for-games/",
  gamegpu5070: "https://en.gamegpu.com/news/igry/dlss-5-snizil-fps-v-cyberpunk-2077-s-71-do-45-fps-na-rtx-5070-v-1440p-s-dlss-4-5-performance",
  gamegpu5080: "https://en.gamegpu.com/news/igry/dlss-5-snizil-fps-na-rtx-5080-s-55-do-30-v-cyberpunk-2077-s-polnoj-trassirovkoj-putej-v-4k",
  gamegpu5090: "https://en.gamegpu.com/news/igry/cyberpunk-2077-v-4k-dlss-quality-s-dlss-5-pokazal-padenie-do-42-fps-na-rtx-5090",
  gamegpuPt: "https://en.gamegpu.com/news/igry/cyberpunk-2077-s-dlss-5-okazalas-medlennee-trassirovki-putej-na-rtx-5090-v-4k",
  gamegpuUpdate: "https://en.gamegpu.com/news/igry/obnovlenie-dlss-5-umenshilo-mertsanie-i-shlejfy-v-cyberpunk-2077",
  videocardz: "https://videocardz.com/newz/experimental-nvidia-dlss-5-mod-already-running-in-more-than-a-dozen-games-including-cyberpunk-2077-and-even-gta-v",
  gtaPc: "https://www.vice.com/en/article/gta-6-pc-online-release-date/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/games/cyberpunk-2077-dlss-5" },
  openGraph: { images: [OG_IMAGE_CYBERPUNK], title: TITLE, description: DESCRIPTION, type: "article", url: PAGE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_CYBERPUNK.url] },
};

const inGame = [
  { name: "DLSS Super Resolution", job: "Raises the frame rate" },
  { name: "DLAA", job: "Cleans up edges at full resolution" },
  { name: "Ray Reconstruction", job: "Cleans up ray-traced light and reflections" },
  { name: "Multi Frame Generation, up to 6X", job: "Smooths motion on RTX 50" },
];

const gpuSettings = [
  {
    id: "rtx-50",
    gpu: "RTX 50",
    has: "Everything in the game's DLSS menu",
    steps: [
      "Super Resolution on Quality, then lower it if you need frames.",
      "Ray Reconstruction whenever ray tracing or path tracing is on.",
      "Frame generation last, once you are near 60 FPS without it. You can pick a fixed multiplier up to 6X or Dynamic.",
    ],
  },
  {
    id: "rtx-40",
    gpu: "RTX 40",
    has: "Super Resolution, DLAA, Ray Reconstruction, 2X Frame Generation",
    steps: [
      "Same order as RTX 50. Your frame generation stops at 2X.",
      "Path tracing is realistic on the faster cards only with Super Resolution on.",
    ],
  },
  {
    id: "rtx-30-20",
    gpu: "RTX 30 and RTX 20",
    has: "Super Resolution, DLAA, Ray Reconstruction",
    steps: [
      "Start with Super Resolution and lighter ray tracing.",
      "NVIDIA Frame Generation needs RTX 40 or newer. The game's FSR 3.1 Frame Generation can be combined with any upscaler.",
    ],
  },
  {
    id: "amd-intel-gtx",
    gpu: "AMD, Intel and GTX",
    has: "FSR or XeSS instead of DLSS",
    steps: [
      "Radeon: FSR 4 appears in the menu once a supported card and driver are installed.",
      "Intel Arc: use XeSS, which the 2.3 update raised to version 2.0.",
    ],
  },
];

const mod5070 = [
  { label: "No ray tracing", off: 138, on: 68 },
  { label: "Ray Tracing: Ultra", off: 111, on: 55 },
  { label: "Path tracing", off: 71, on: 45 },
];

const otherGames = [
  { game: "GTA V", status: "Mods only", note: "Not on NVIDIA's DLSS 5 list." },
  { game: "GTA 6", status: "No PC version", note: "Out on PS5 and Xbox Series X|S since November 19, 2026. Rockstar has not announced an official PC version, and DLSS 5 does not run on consoles." },
  { game: "Skyrim", status: "Mods only", note: "The Bethesda RPG on NVIDIA's list is Oblivion Remastered, not Skyrim." },
  { game: "Red Dead Redemption 2", status: "Not announced", note: "Not on NVIDIA's DLSS 5 list." },
  { game: "The Witcher 3", status: "Not announced", note: "Also by CD Projekt Red. The Remastered version has path tracing and DLSS 4.5, but not DLSS 5." },
  { game: "Starfield, Resident Evil Requiem", status: "Announced", note: "On NVIDIA's list since March 2026, still without a date." },
];

const faqs = [
  {
    question: "Does Cyberpunk 2077 have DLSS 5?",
    answer:
      "No. As of December 22, 2026 there is no official DLSS 5 Neural Rendering in Cyberpunk 2077, and the game is not on NVIDIA's list of announced DLSS 5 titles. Its October 2026 Edgerunners 2 update added DLSS 4.5, which is a different feature set.",
  },
  {
    question: "Then how do people run DLSS 5 in Cyberpunk 2077?",
    answer:
      "With community mods that push NVIDIA's Neural Rendering files into games that never shipped it. Neither NVIDIA nor CD Projekt Red supports them.",
  },
  {
    question: "How much FPS does the DLSS 5 mod cost in Cyberpunk 2077?",
    answer:
      "On an RTX 5070 at 1440p, GameGPU measured 138 to 68 FPS without ray tracing, 111 to 55 with Ultra ray tracing and 71 to 45 with path tracing. That works out to roughly 7.5 to 9 extra milliseconds per frame each time.",
  },
  {
    question: "Is DLSS 5 better than path tracing in Cyberpunk 2077?",
    answer:
      "They do different jobs. Path tracing calculates where light goes. DLSS 5 repaints how materials and light look in the finished frame. In one RTX 5090 test at 4K, the mod without path tracing ran at 60 FPS and official path tracing with DLSS Quality ran at 66 FPS, so the mod is not a cheap shortcut.",
  },
  {
    question: "Does the Switch 2 or PS5 version of Cyberpunk 2077 get DLSS 5?",
    answer:
      "No. The Switch 2 version uses NVIDIA's DLSS upscaling, but not DLSS 5. PS5 and Xbox do not run NVIDIA DLSS at all.",
  },
];

export default function CyberpunkDlss5Page() {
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
      image: `https://www.dlss5.net${OG_IMAGE_CYBERPUNK.url}`,
      about: { "@type": "VideoGame", name: "Cyberpunk 2077", gamePlatform: "PC" },
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "DLSS 5 games", item: "https://www.dlss5.net/dlss-5-games" },
        { "@type": "ListItem", position: 3, name: "Cyberpunk 2077", item: PAGE_URL },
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
        <Link href="/dlss-5-games" className="hover:text-foreground">Games</Link>
        <span className="mx-2">/</span>
        <span>Cyberpunk 2077</span>
      </nav>

      <header className="mb-10">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Checked <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Does Cyberpunk 2077 support DLSS 5?</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">No, not officially.</strong> The DLSS 5 clips of Night City are made with
          community mods. What the game does have is DLSS 4.5, added in the October 2026 Edgerunners 2 update, and most
          players will get more out of that today.
        </p>
      </header>

      <section id="official-vs-mod" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">What is in the game, and what is a mod</h2>
        <figure aria-labelledby="official-vs-mod-caption" className="rounded-xl border border-border p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-[3fr_2fr]">
            <div className="rounded-lg border border-green-500/40 bg-green-500/5 p-4">
              <p className="mb-3 font-semibold text-green-400">In the game: DLSS 4.5</p>
              <ul className="space-y-2">
                {inGame.map((item) => (
                  <li key={item.name} className="rounded-md bg-background/60 px-3 py-2 text-sm">
                    <span className="block font-medium">{item.name}</span>
                    <span className="block text-muted-foreground">{item.job}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-lg border border-dashed border-orange-500/50 bg-orange-500/5 p-4">
              <p className="mb-3 font-semibold text-orange-400">Mods only: DLSS 5</p>
              <div className="rounded-md bg-background/60 px-3 py-2 text-sm">
                <span className="block font-medium">Neural Rendering</span>
                <span className="block text-muted-foreground">Repaints light and materials. Costs frame rate.</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                No menu option, no official patch, no date.
              </p>
            </div>
          </div>
          <figcaption id="official-vs-mod-caption" className="mt-4 text-sm text-muted-foreground">
            Cyberpunk 2077 on PC, {CHECKED_LABEL}. Sources:{" "}
            <a href={SOURCES.edgerunners} className="text-blue-400 hover:underline">CD Projekt Red</a>,{" "}
            <a href={SOURCES.nvidia45} className="text-blue-400 hover:underline">NVIDIA on DLSS 4.5</a>,{" "}
            <a href={SOURCES.nvidiaList} className="text-blue-400 hover:underline">NVIDIA&apos;s DLSS 5 games list</a>.
          </figcaption>
        </figure>
        <p className="mt-4 leading-relaxed text-foreground/80">
          The version numbers cause the mix-up. DLSS 4.5 makes the game run faster and cleans up ray tracing. DLSS 5 is a
          separate feature that changes how the picture looks. Updating Cyberpunk 2077 or your driver gives you the first
          one, not the second.
        </p>
      </section>

      <section id="mod-fps" className="mb-12 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-bold">What the DLSS 5 mod does to your frame rate</h2>
        <p className="leading-relaxed text-foreground/80">
          It takes about the same bite out of every frame, whatever your settings are. On an RTX 5070 at 1440p that is
          roughly 7.5 to 9 milliseconds. A fast scene therefore loses half its FPS, while a slow path-traced scene loses
          about a third.
        </p>
        <FpsChart
          chart={{
            caption: "Cyberpunk 2077 with the DLSS 5 mod: RTX 5070, 1440p, DLSS 4.5 Performance",
            unit: "FPS",
            offLabel: "Without mod",
            onLabel: "With DLSS 5 mod",
            rows: mod5070,
            source: { label: "GameGPU", href: SOURCES.gamegpu5070 },
            showFrameTime: true,
          }}
        />
        <p className="leading-relaxed text-foreground/80">
          Faster cards do not escape it at 4K. An RTX 5080 with full path tracing went from{" "}
          <a href={SOURCES.gamegpu5080} className="text-blue-400 hover:underline">55 to 30 FPS</a>, and an RTX 5090 with
          DLSS Quality from <a href={SOURCES.gamegpu5090} className="text-blue-400 hover:underline">63 to 42 FPS</a>{" "}
          (+{addedFrameTime(63, 42)} ms). A newer version of the DLSS 5 files, in its performance mode, later ran{" "}
          <a href={SOURCES.gamegpuUpdate} className="text-blue-400 hover:underline">about 20% faster</a> on an RTX 5090 and
          flickered less, with weaker shadows in some scenes.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We did not run these tests. The RTX 5070 was tuned by its owner and used the UltraPlus graphics mod as well, so your
          numbers will differ. The milliseconds are our conversion of the published FPS. Results from a mod do not
          predict how an official version would run.
        </p>
      </section>

      <section id="settings" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Best official settings for your graphics card</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          If you want Night City to look its best without mods, path tracing with Ray Reconstruction is the closest thing.
          Here is what your card can use.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {gpuSettings.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-24 rounded-lg border border-border p-5">
              <h3 className="text-lg font-semibold">{group.gpu}</h3>
              <p className="mt-1 text-sm text-green-400">{group.has}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/80">
                {group.steps.map((step) => <li key={step}>{step}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Upscaler details come from CD Projekt Red&apos;s{" "}
          <a href={SOURCES.patch23} className="text-blue-400 hover:underline">2.3</a> and{" "}
          <a href={SOURCES.edgerunners} className="text-blue-400 hover:underline">Edgerunners 2</a> notes. More on each
          option: <Link href="/dlss-4-5-ray-reconstruction" className="text-blue-400 hover:underline">Ray Reconstruction</Link>{" "}
          and <Link href="/dlss-4-5-dynamic-mfg-settings" className="text-blue-400 hover:underline">Dynamic Multi Frame Generation settings</Link>.
        </p>
      </section>

      <section id="mod-risks" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Before you try a DLSS 5 mod</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong className="text-foreground">Check who made the file.</strong> These packs replace or add DLL files. Fake &quot;DLSS 5&quot; downloads are an easy way to spread malware.</li>
          <li><strong className="text-foreground">Expect breakage.</strong> A game patch can stop a mod from working. In the RTX 5070 test, switching the effect off and on again kept about 1 GB more video memory in use each time.</li>
          <li><strong className="text-foreground">Keep it out of online games.</strong> Cyberpunk 2077 is single-player, but the same files in another game can trigger anti-cheat.</li>
        </ul>
        <p>
          We do not link to mod files or explain how to install them. Our{" "}
          <Link href="/dlss-5-mods" className="text-blue-400 hover:underline">guide to DLSS 5 mods and their risks</Link>{" "}
          covers the tools by name.
        </p>
      </section>

      <section id="official-support" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Will Cyberpunk 2077 get DLSS 5 officially?</h2>
        <p>
          Nobody has said so. We found no statement from CD Projekt Red or NVIDIA promising it or ruling it out. The game
          has often been early with new NVIDIA features, which is why many players expect it, but that is a guess and not a
          plan.
        </p>
        <p>
          An official version would show up in one of three places: CD Projekt Red&apos;s patch notes, an NVIDIA GeForce
          article, or a Neural Rendering switch in the game&apos;s graphics menu. A YouTube video or a mod page is not a
          sign of any of them.
        </p>
        <UpdateAlertForm
          defaultTopics={["games"]}
          sourcePage="/games/cyberpunk-2077-dlss-5"
          heading="Get an email when a new game gets DLSS 5"
          description="One short email when a game's official DLSS 5 patch is out. No rumors, no newsletter."
        />
      </section>

      <section id="try-dlss-5" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Want to see real DLSS 5?</h2>
        <p>
          It is live in <Link href="/dlss-5-games" className="text-blue-400 hover:underline">four PC games</Link>: NBA 2K27,
          Hogwarts Legacy, War Thunder and Where Winds Meet. You need an RTX 50 card or an RTX Spark laptop, or a GeForce NOW
          Ultimate membership. To judge the look first, drag through our{" "}
          <Link href="/dlss-5-comparison" className="text-blue-400 hover:underline">DLSS 5 on vs off comparison</Link>.
        </p>
        <UpgradeOptionsCard
          gpu={{ id: "rtx-5070-ti", name: "NVIDIA GeForce RTX 5070 Ti", dlss5_support: "confirmed" }}
          placement="cyberpunk-2077-guide"
          heading="Cards and cloud options for path tracing and DLSS 5"
        />
      </section>

      <section id="other-games" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">GTA, Skyrim, The Witcher 3: do they have DLSS 5?</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          The same mix-up happens with other big games. None of these has official DLSS 5 today.
        </p>
        <dl className="divide-y divide-border rounded-lg border border-border">
          {otherGames.map((item) => (
            <div key={item.game} className="p-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
              <dt className="font-semibold">
                {item.game}
                <span className={`mt-0.5 block text-sm font-medium ${item.status === "Announced" ? "text-yellow-400" : "text-orange-400"}`}>{item.status}</span>
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-foreground/80 sm:mt-0">{item.note}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">
          Two older games do have an official DLSS 5 option: Portal with RTX and the Half-Life 2 RTX demo, through NVIDIA&apos;s{" "}
          <a href="https://www.nvidia.com/en-us/geforce/news/remix-1-6-dlss-5-comfyui-2-0-minecraft-rtx-beta/" className="text-blue-400 hover:underline">RTX Remix 1.6</a>.
          Sources: <a href={SOURCES.nvidiaList} className="text-blue-400 hover:underline">NVIDIA&apos;s DLSS 5 games list</a>,{" "}
          <a href="https://www.nvidia.com/en-us/geforce/news/nvidia-rtx-games-engines-apps/" className="text-blue-400 hover:underline">NVIDIA&apos;s RTX games list</a>,{" "}
          <a href={SOURCES.videocardz} className="text-blue-400 hover:underline">VideoCardz on modded games</a>,{" "}
          <a href={SOURCES.gtaPc} className="text-blue-400 hover:underline">Vice on the GTA 6 PC version</a>.
        </p>
      </section>

      <section id="faq" className="mb-12 space-y-5">
        <h2 className="text-2xl font-bold">Cyberpunk 2077 DLSS 5 FAQ</h2>
        {faqs.map((item) => (
          <div key={item.question}>
            <h3 className="mb-1 font-semibold">{item.question}</h3>
            <p className="leading-relaxed text-foreground/80">{item.answer}</p>
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          The path tracing comparison is from <a href={SOURCES.gamegpuPt} className="text-blue-400 hover:underline">GameGPU</a>.
        </p>
      </section>

      <ArticleTrustBlock reviewedAt={CHECKED} />
    </main>
  );
}
