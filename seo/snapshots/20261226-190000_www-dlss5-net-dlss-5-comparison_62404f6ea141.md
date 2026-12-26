---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/dlss-5-comparison
source_file: app/(en)/dlss-5-comparison/page.tsx
sha256_prefix: 62404f6ea141
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import ComparisonSlider from "@/components/ComparisonSlider";
import FpsChart from "@/components/FpsChart";
import VideoEmbed from "@/components/VideoEmbed";
import { HOGWARTS_COMPARISONS, WHERE_WINDS_MEET_COMPARISONS } from "@/lib/comparisons";
import { OG_IMAGE_COMPARISON } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/dlss-5-comparison";
const TITLE = "DLSS 5 Comparison: On vs Off in 4 Before & After Scenes";
const DESCRIPTION =
  "Drag four official DLSS 5 on/off pairs, see heatmaps of what changes, and check the FPS cost. Fine detail rises up to 33% while brightness barely moves.";
const CHECKED = "2026-12-22";
const CHECKED_LABEL = "December 22, 2026";

const SOURCES = {
  hogwarts: "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  dsoHogwarts: "https://www.dsogaming.com/articles/hogwarts-legacy-nvidia-dlss-5-benchmarks-comparisons/",
  dsoWinds: "https://www.dsogaming.com/articles/where-winds-meet-has-the-best-official-dlss-5-implementation/",
  tomsGuide:
    "https://www.tomsguide.com/computing/gpus/i-tested-dlss-5-on-two-graphically-demanding-games-the-results-are-impressive-but-theres-a-huge-tradeoff",
  pcghWarThunder: "https://framesgames.com/dlss-5-war-thunder-pcgh-test/",
  pcgamer:
    "https://www.pcgamer.com/hardware/graphics-cards/dlss-5-can-slash-performance-by-up-to-73-percent-on-an-rtx-5080-gaming-pc-in-nba-2k27-and-im-left-wondering-what-kind-of-mega-rig-youd-need-to-justify-the-hit/",
  facesMarch:
    "https://www.notebookcheck.net/Digital-Foundry-s-Alex-Battaglia-calls-DLSS-5-out-for-messing-with-artistic-vision-and-serious-ethical-concerns.1253527.0.html",
  facesUpdated:
    "https://videocardz.com/newz/nvidia-shows-updated-dlss-5-in-hogwarts-legacy-and-the-faces-look-very-different-from-earlier-demo",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/dlss-5-comparison" },
  openGraph: { images: [OG_IMAGE_COMPARISON], title: TITLE, description: DESCRIPTION, type: "article", url: PAGE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_COMPARISON.url] },
};

// Measured from the two published stills of each pair (method on the page):
// CIELAB lightness, 95th-percentile lightness, mean chroma, and local contrast
// in a 5px window. NVIDIA's corner badges are masked out.
const scenes = [
  {
    id: "hogsmeade",
    name: "Hogsmeade square",
    game: "Hogwarts Legacy",
    slider: HOGWARTS_COMPARISONS[0],
    heatmap: "/images/comparisons/heatmaps/hogwarts-hogsmeade.webp",
    brightness: "36.7 → 35.8",
    highlights: "88.1 → 81.7",
    detail: 33,
    color: -6,
    look: "Look at the cobbles in the foreground and the sky behind the roofs. Individual stones gain edges, and the bright haze between the buildings is pulled back so the towers separate from the clouds.",
    heatmapAlt: "Heatmap of the Hogsmeade scene: the strongest changes are in the sky haze, string lights and window frames; the cobbled ground changes only a little",
  },
  {
    id: "castle",
    name: "Castle from the air",
    game: "Hogwarts Legacy",
    slider: HOGWARTS_COMPARISONS[1],
    heatmap: "/images/comparisons/heatmaps/hogwarts-castle.webp",
    brightness: "42.1 → 41.9",
    highlights: "79.1 → 78.4",
    detail: 4,
    color: -3,
    look: "This is the pair where you have to hunt for the difference. The castle is far away, so there is little surface detail for the model to work with. The rider's gloves and the broom handle change most.",
    heatmapAlt: "Heatmap of the castle flight scene: almost the whole frame is dark, meaning little change, with small bright spots on the rider's gloves and broom",
  },
  {
    id: "courtyard",
    name: "Temple courtyard",
    game: "Where Winds Meet",
    slider: WHERE_WINDS_MEET_COMPARISONS[0],
    heatmap: "/images/comparisons/heatmaps/where-winds-meet-courtyard.webp",
    brightness: "22.9 → 23.2",
    highlights: "70.5 → 64.4",
    detail: 23,
    color: -12,
    look: "Watch the sunlit strip of grass and the wet-looking bench edge on the right. With DLSS 5 on, those hot spots calm down and the wood grain and hanging plaques become readable.",
    heatmapAlt: "Heatmap of the temple courtyard: bright bands on the sunlit grass, tree canopy and bench edge show the strongest changes",
  },
  {
    id: "forest",
    name: "Bamboo forest shrine",
    game: "Where Winds Meet",
    slider: WHERE_WINDS_MEET_COMPARISONS[1],
    heatmap: "/images/comparisons/heatmaps/where-winds-meet-forest.webp",
    brightness: "31.2 → 31.3",
    highlights: "79.8 → 75.0",
    detail: 26,
    color: -8,
    look: "Check the leaves in the middle and the grass at the bottom right. Leaves get their own shadows instead of blending into one green shape, and the fog behind the stones thins out.",
    heatmapAlt: "Heatmap of the bamboo forest: leaves, grass and the bright gaps between trees change strongly, the dark tree line hardly at all",
  },
];

const costRows = [
  { label: "Hogwarts Legacy, opening area · RTX 5090", off: 173, on: 100 },
  { label: "Hogwarts Legacy, Hogsmeade · RTX 5090", off: 123, on: 98 },
  { label: "Where Winds Meet · RTX 5080", off: 113, on: 66 },
  { label: "War Thunder · RTX 5080", off: 98, on: 56 },
];

const reviewerNotes = [
  {
    game: "Hogwarts Legacy",
    better: "Hogsmeade looked clearly better to DSOGaming.",
    worse: "White outlines around some characters, and a smaller upgrade than the reveal trailer promised.",
    source: { label: "DSOGaming", href: SOURCES.dsoHogwarts },
  },
  {
    game: "Where Winds Meet",
    better: "Stronger, more realistic light on faces, and more visible detail in foliage and rock.",
    worse: "20–25 ms of extra latency in the same test.",
    source: { label: "Tom's Guide", href: SOURCES.tomsGuide },
  },
  {
    game: "War Thunder",
    better: "Fine shadows, wet ground, mud and metal gain depth up close and in narrow streets.",
    worse: "On open maps and distant vehicles the gain is small, but the cost stays the same. Objects coming out from behind a tree can turn grainy for a moment.",
    source: { label: "PCGH test, summarized by FramesGames", href: SOURCES.pcghWarThunder },
  },
];

const toggles = [
  { game: "NBA 2K27", how: "Press F9 during play or in a replay.", href: "/games/nba-2k27-dlss-5#how-to-enable" },
  { game: "Hogwarts Legacy", how: "Press Shift+Alt+B once Upscale Type is NVIDIA DLSS.", href: "/games/hogwarts-legacy-dlss-5#how-to-enable" },
  { game: "War Thunder", how: "Press F9 once Neural Rendering is on under Settings → Graphics → Display.", href: "/games/war-thunder-dlss-5#turn-on" },
  { game: "Where Winds Meet", how: "Neural Rendering toggle, plus Tone, Structure and Character sliders.", href: "/games/where-winds-meet-dlss-5#how-to-enable" },
];

const faqs = [
  {
    question: "What does DLSS 5 look like compared with DLSS 5 off?",
    answer:
      "Surfaces look more textured and bright areas look less blown out. Across four official on/off pairs we measured, fine-detail contrast rose 4% to 33% and the brightest areas got darker in every scene, while average brightness changed by less than one point on a 100-point scale.",
  },
  {
    question: "Is DLSS 5 just a sharpening or brightness filter?",
    answer:
      "The measurements do not fit either. A brightness filter would shift the whole frame, but the average stays put. A sharpening filter would not pull down highlights or thin out haze. DLSS 5 also changes some materials strongly and leaves others in the same frame almost untouched.",
  },
  {
    question: "Does DLSS 5 change characters' faces?",
    answer:
      "It can, because skin and hair are materials too. NVIDIA's March 2026 demo was criticized for making Resident Evil Requiem's Grace look like a different person. The shipped games are milder, and Where Winds Meet has a separate Character slider. None of the four pairs on this page is a face close-up, so judge that in your own game.",
  },
  {
    question: "How much FPS do you lose with DLSS 5 on?",
    answer:
      "In published 4K tests with DLSS Quality and no frame generation, 20% to 43%: Hogwarts Legacy went from 173 to 100 FPS on an RTX 5090, Where Winds Meet from 113 to 66 and War Thunder from 98 to 56 on an RTX 5080.",
  },
  {
    question: "Which scenes show the biggest DLSS 5 difference?",
    answer:
      "Close, detailed surfaces under mixed light: leaves, grass, wood, stone and wet ground. Far-away views show the least. In our set, the bamboo forest changed most and the distant castle view changed least.",
  },
];

export default function Dlss5ComparisonPage() {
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
      image: [
        `https://www.dlss5.net${OG_IMAGE_COMPARISON.url}`,
        ...scenes.map((scene) => `https://www.dlss5.net${scene.slider.afterSrc}`),
      ],
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "DLSS 5 comparison", item: PAGE_URL },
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
        <span>DLSS 5 comparison</span>
      </nav>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Checked <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          DLSS 5 comparison: before and after, on vs off
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          DLSS 5 makes surfaces look more detailed and tames blown-out light. It does not make the whole picture
          brighter or more colorful. Drag the sliders to see it in four scenes, then use the heatmaps to see exactly
          where each frame changed.
        </p>
        <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2 text-sm">
          {[
            ["#scenes", "4 on/off scenes"],
            ["#numbers", "What changed, in numbers"],
            ["#fps", "FPS cost"],
            ["#faces", "Faces"],
            ["#worth-it", "Should you turn it on?"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 hover:border-blue-400 hover:text-blue-400">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="scenes" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">DLSS 5 on vs off: four scenes from two games</h2>
        <p className="leading-relaxed text-foreground/80">
          These are NVIDIA&apos;s own press captures from the November 2026 game launches. NVIDIA picked the scenes, so
          expect them to flatter the feature. In each heatmap, dark means the pixel hardly changed and bright yellow
          means it changed a lot. The two black boxes cover NVIDIA&apos;s on/off labels.
        </p>
        {scenes.map((scene, index) => (
          <article key={scene.id} id={scene.id} className="mt-10 scroll-mt-24">
            <h3 className="text-xl font-bold">
              {scene.name} <span className="font-normal text-muted-foreground">· {scene.game}</span>
            </h3>
            <p className="mt-2 leading-relaxed text-foreground/80">{scene.look}</p>
            <ComparisonSlider {...scene.slider} priority={index === 0} />
            <figure className="rounded-xl border border-border p-3 sm:grid sm:grid-cols-[3fr_2fr] sm:items-center sm:gap-5 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={scene.heatmap}
                alt={scene.heatmapAlt}
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-lg"
              />
              <figcaption className="mt-3 text-sm sm:mt-0">
                <span className="mb-2 block font-semibold">Where this frame changed</span>
                <span className="flex justify-between gap-3 border-t border-border/60 py-1.5">
                  <span className="text-muted-foreground">Fine detail</span>
                  <strong className="tabular-nums text-green-400">+{scene.detail}%</strong>
                </span>
                <span className="flex justify-between gap-3 border-t border-border/60 py-1.5">
                  <span className="text-muted-foreground">Brightest areas</span>
                  <strong className="tabular-nums">{scene.highlights}</strong>
                </span>
                <span className="flex justify-between gap-3 border-t border-border/60 py-1.5">
                  <span className="text-muted-foreground">Average brightness</span>
                  <strong className="tabular-nums">{scene.brightness}</strong>
                </span>
              </figcaption>
            </figure>
          </article>
        ))}
      </section>

      <section id="numbers" className="mb-12 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-bold">What DLSS 5 changes, in numbers</h2>
        <p className="leading-relaxed text-foreground/80">
          We compared the two stills of each pair pixel by pixel. Three patterns hold in all four scenes:
        </p>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-foreground/80">
          <li><strong className="text-foreground">Detail goes up.</strong> Between 4% and 33% more contrast between neighboring pixels, most on nearby surfaces.</li>
          <li><strong className="text-foreground">Highlights come down.</strong> The brightest 5% of each frame got darker every time.</li>
          <li><strong className="text-foreground">Color gets slightly calmer.</strong> Saturation fell 3% to 12%. Average brightness moved by less than one point out of 100.</li>
        </ol>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full table-fixed text-left text-xs sm:text-sm">
            <caption className="sr-only">Measured differences between DLSS 5 off and on in four official image pairs</caption>
            <thead className="bg-muted/40">
              <tr>
                <th scope="col" className="w-[31%] p-2.5 font-semibold sm:p-3">Scene</th>
                <th scope="col" className="p-2.5 font-semibold sm:p-3">Detail</th>
                <th scope="col" className="w-[25%] p-2.5 font-semibold sm:p-3">Highlights</th>
                <th scope="col" className="p-2.5 font-semibold sm:p-3">Color</th>
              </tr>
            </thead>
            <tbody>
              {scenes.map((scene) => (
                <tr key={scene.id} className="border-t border-border/70">
                  <th scope="row" className="p-2.5 font-medium sm:p-3">
                    <a href={`#${scene.id}`} className="text-blue-400 hover:underline">{scene.name}</a>
                  </th>
                  <td className="p-2.5 tabular-nums sm:p-3">+{scene.detail}%</td>
                  <td className="p-2.5 tabular-nums sm:p-3">{scene.highlights}</td>
                  <td className="p-2.5 tabular-nums sm:p-3">−{Math.abs(scene.color)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <details className="rounded-lg border border-border p-4 text-sm leading-relaxed text-foreground/80">
          <summary className="cursor-pointer font-semibold text-foreground">How we measured, and what this cannot tell you</summary>
          <p className="mt-3">
            Both stills were compared at 1440×810 in the CIELAB color space, where brightness runs from 0 (black) to 100
            (white). Detail is the average difference between a pixel and its 5×5 neighborhood. Highlights is the 95th
            percentile of brightness. The on/off badges in the corners were left out.
          </p>
          <p className="mt-2">
            Four scenes picked by NVIDIA are a small and friendly sample. The files are compressed web images, and leaves
            or clouds can move between two captures, which adds some difference that DLSS 5 did not cause. Stills also say
            nothing about flicker or trails in motion.
          </p>
        </details>
      </section>

      <section id="reviews" className="mb-12 space-y-4">
        <h2 className="text-2xl font-bold">What reviewers saw while playing</h2>
        <p className="leading-relaxed text-foreground/80">
          Press stills skip motion and mistakes. These notes come from people who tested the released games.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {reviewerNotes.map((note) => (
            <div key={note.game} className="rounded-lg border border-border p-4 text-sm leading-relaxed">
              <h3 className="mb-2 text-base font-semibold">{note.game}</h3>
              <p><span className="font-semibold text-green-400">Better:</span> {note.better}</p>
              <p className="mt-2"><span className="font-semibold text-orange-400">Watch for:</span> {note.worse}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Source: <a href={note.source.href} className="text-blue-400 hover:underline">{note.source.label}</a>
              </p>
            </div>
          ))}
        </div>
        <VideoEmbed
          id="DUp0h7TCeuM"
          title="Where Winds Meet | NVIDIA DLSS 5 Reveal"
          channel="NVIDIA GeForce"
          caption="NVIDIA's on/off footage of Where Winds Meet in motion. Watch leaves, cloth edges and hair, where flicker would show first."
        />
      </section>

      <section id="fps" className="mb-12 scroll-mt-24 space-y-4">
        <h2 className="text-2xl font-bold">What the better image costs in FPS</h2>
        <p className="leading-relaxed text-foreground/80">
          All four results are 4K with DLSS Quality and no frame generation. The milliseconds are our conversion of the
          published frame rates. They show the price more fairly than percentages do: DLSS 5 added about 2 to 8 ms to every
          frame, so the faster your game already runs, the bigger the percentage loss looks.
        </p>
        <FpsChart
          chart={{
            caption: "Published 4K tests, DLSS Quality, no frame generation",
            unit: "FPS",
            offLabel: "DLSS 5 off",
            onLabel: "DLSS 5 on",
            rows: costRows,
            showFrameTime: true,
          }}
        />
        <p className="leading-relaxed text-foreground/80">
          Upscaling does not win it all back. In the same Tom&apos;s Guide test, both games ran slower with DLSS Quality plus
          DLSS 5 than at native 4K without either: 66 against 98 FPS in Where Winds Meet, and 56 against 112 FPS in War
          Thunder.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Sources: <a href={SOURCES.dsoHogwarts} className="text-blue-400 hover:underline">DSOGaming</a> (Hogwarts Legacy)
          and <a href={SOURCES.tomsGuide} className="text-blue-400 hover:underline">Tom&apos;s Guide</a> (Where Winds Meet,
          War Thunder). Hogsmeade is limited by the processor, which hides part of the cost. These games use the faster
          October 2026 model. On the first model, <a href={SOURCES.pcgamer} className="text-blue-400 hover:underline">PC Gamer</a> saw
          an RTX 5080 fall from 183 to 49 FPS in NBA 2K27 at 4K. More results are on the{" "}
          <Link href="/dlss-5-system-requirements#benchmarks" className="text-blue-400 hover:underline">benchmarks page</Link>.
        </p>
      </section>

      <section id="faces" className="mb-12 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
        <h2 className="text-2xl font-bold text-foreground">Faces: why the first demo and the released games look different</h2>
        <p>
          If you remember DLSS 5 as the feature that gave game characters a new face, that was NVIDIA&apos;s March 2026
          demo. Digital Foundry&apos;s Alex Battaglia said Grace from Resident Evil Requiem looked like{" "}
          <a href={SOURCES.facesMarch} className="text-blue-400 hover:underline">a completely different person</a>.
        </p>
        <p>
          The version in stores is milder. NVIDIA&apos;s later Hogwarts Legacy images{" "}
          <a href={SOURCES.facesUpdated} className="text-blue-400 hover:underline">changed faces far less</a>, studios can
          limit the effect on characters, and Where Winds Meet gives players{" "}
          <a href={SOURCES.dsoWinds} className="text-blue-400 hover:underline">separate sliders</a> for tone, structure and
          characters. If skin looks wrong to you there, lower the character slider first and keep the scenery upgrade.
        </p>
      </section>

      <section id="try-it" className="mb-12 space-y-4">
        <h2 className="text-2xl font-bold">Make your own before and after</h2>
        <p className="leading-relaxed text-foreground/80">
          Stand still, change only this one setting, and look at the same spot. Then repeat it while turning the camera,
          because motion is where problems show up.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {toggles.map((item) => (
            <li key={item.game} className="rounded-lg border border-border p-4 text-sm leading-relaxed">
              <Link href={item.href} className="inline-flex min-h-11 items-center font-semibold text-blue-400 hover:underline">{item.game}</Link>
              <p className="text-foreground/80">{item.how}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="worth-it" className="mb-12 scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Should you turn DLSS 5 on?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-5">
            <h3 className="mb-2 font-semibold text-green-400">Turn it on if</h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>You play slower, scenic games and stop to look around.</li>
              <li>You stay near 60 FPS with it on, before frame generation.</li>
              <li>You mostly see close surfaces: forests, towns, interiors.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-orange-500/30 bg-orange-500/5 p-5">
            <h3 className="mb-2 font-semibold text-orange-400">Leave it off if</h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>You play competitively. One test measured 20–25 ms of added latency.</li>
              <li>Your base frame rate drops well below 60 FPS.</li>
              <li>You mostly look at distant targets on open maps.</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 leading-relaxed text-foreground/80">
          Not sure your card can run it at all? <Link href="/" className="text-blue-400 hover:underline">Check your GPU</Link>.
          Today that means RTX 50 or RTX Spark in{" "}
          <Link href="/dlss-5-games" className="text-blue-400 hover:underline">four supported games</Link>, or GeForce NOW
          Ultimate.
        </p>
      </section>

      <section id="faq" className="mb-12 space-y-5">
        <h2 className="text-2xl font-bold">DLSS 5 comparison FAQ</h2>
        {faqs.map((item) => (
          <div key={item.question}>
            <h3 className="mb-1 font-semibold">{item.question}</h3>
            <p className="leading-relaxed text-foreground/80">{item.answer}</p>
          </div>
        ))}
      </section>

      <section className="mb-10 text-sm leading-relaxed text-muted-foreground">
        <h2 className="mb-3 text-xl font-bold text-foreground">Image sources and rights</h2>
        <p>
          The on/off pairs come from NVIDIA&apos;s{" "}
          <a href={SOURCES.hogwarts} className="text-blue-400 hover:underline">Hogwarts Legacy and Where Winds Meet announcement</a>{" "}
          and are shown for review and comparison. Rights stay with NVIDIA, Warner Bros. Games / Avalanche Software and
          Everstone Studio / NetEase Games. The heatmaps and measurements are ours. For how the feature works, read{" "}
          <Link href="/dlss-5-neural-rendering" className="text-blue-400 hover:underline">DLSS 5 Neural Rendering explained</Link>.
        </p>
      </section>
      <ArticleTrustBlock reviewedAt={CHECKED} />
    </main>
  );
}
