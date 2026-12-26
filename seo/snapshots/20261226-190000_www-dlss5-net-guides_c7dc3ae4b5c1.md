---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/guides
source_file: app/(en)/guides/page.tsx
sha256_prefix: c7dc3ae4b5c1
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGE_EN } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "DLSS 5 Guides: Setup, Games & GPU Compatibility",
  description:
    "Set up DLSS 5, check your GPU and find supported games. Get NBA 2K27 troubleshooting, AMD options, and clear guides to DLSS 4.5 features.",
  alternates: { canonical: "/guides" },
  openGraph: {
    images: [OG_IMAGE_EN],
    title: "DLSS 5 Guides: Setup, Games & GPU Compatibility",
    description:
      "Set up DLSS 5, check your GPU and find supported games. Get NBA 2K27 troubleshooting, AMD options, and clear guides to DLSS 4.5 features.",
    url: "https://www.dlss5.net/guides",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "DLSS 5 Guides: Setup, Games & GPU Compatibility",
    description:
      "Set up DLSS 5, check your GPU and find supported games. Get NBA 2K27 troubleshooting, AMD options, and clear guides to DLSS 4.5 features.",
  },
};

const guideGroups = [
  {
    title: "Set up DLSS 5",
    description: "Find the official downloads, check your hardware, and fix a missing game setting.",
    links: [
      { href: "/dlss-5-download", title: "DLSS 5 download and setup", description: "Official driver and game updates, requirements, and what to check when the option is missing." },
      { href: "/dlss-5-amd", title: "DLSS 5 on AMD", description: "Local support, GeForce NOW requirements, and the limits of community mods." },
      { href: "/dlss-5-ps5", title: "DLSS 5 on PS5, Switch 2, Mac and phones", description: "Why consoles cannot run it and how GeForce NOW streams DLSS 5 games to any device." },
      { href: "/dlss-5-mobile", title: "DLSS 5 on Android and iPhone", description: "Why every DLSS 5 APK is fake, and how to stream DLSS 5 games to a phone." },
      { href: "/dlss-5-mods", title: "Unofficial DLSS 5 mods and their risks", description: "What community tools do on cards NVIDIA does not support." },
      { href: "/mfg-unlocker", title: "MFG Unlocker explained", description: "What the frame generation mod adds on RTX 40, 30 and 20 cards, and where it is unsafe." },
      { href: "/dlss-4-5-dynamic-mfg-settings", title: "DLSS 4.5 Dynamic MFG settings", description: "NVIDIA App settings for RTX 50, frame-rate targets, and when to use 2X instead." },
    ],
  },
  {
    title: "Compatibility and requirements",
    description:
      "Check which features your GPU can run and what each game requires.",
    links: [
      {
        href: "/dlss-supported-cards",
        title: "All DLSS supported cards",
        description: "Compare Super Resolution, Ray Reconstruction, Frame Generation, and MFG by RTX generation.",
      },
      {
        href: "/dlss-4-5-supported-cards",
        title: "DLSS 4.5 supported cards",
        description: "Check the exact DLSS 4.5 features available on RTX 20, 30, 40, and 50.",
      },
      {
        href: "/dlss-5-supported-cards",
        title: "DLSS 5 supported cards",
        description: "Confirmed, planned, unsupported, and no-DLSS GPU groups.",
      },
      {
        href: "/dlss-5-system-requirements",
        title: "DLSS 5 system requirements",
        description: "Check your GPU, driver and game before enabling Neural Rendering.",
      },
      {
        href: "/dlss-5-rtx-50-series",
        title: "DLSS 5 on RTX 50 Series (5060–5090)",
        description: "Compare RTX 5060, 5060 Ti, 5070, 5080, 5090 and laptop VRAM tiers, live games, and benchmarks.",
      },
      {
        href: "/dlss-5-price",
        title: "DLSS 5 price & real cost",
        description: "Free software ($0) vs real upgrade costs: GeForce NOW Ultimate ($19.99/mo), RTX 5050–5090 MSRPs, and break-even calculator.",
      },
      {
        href: "/dlss-5-rtx-40-series",
        title: "Will DLSS 5 be on RTX 40?",
        description: "RTX 4060, 4070, Ti, Super and laptop support: planned, with no release date.",
      },
      {
        href: "/dlss-5-rtx-30-series",
        title: "DLSS 5 on RTX 30 and RTX 20",
        description: "RTX 3060, 3070, 3080, 3090 and RTX 20: not supported, what still works, and upgrade options.",
      },
    ],
  },
  {
    title: "Release and evidence",
    description:
      "Start here when you need dates, source quality, game lists, and the difference between announced, available, and still unverified claims.",
    links: [
      {
        href: "/dlss-5-release-date",
        title: "DLSS 5 release date",
        description: "NBA 2K27 launch date and the status of later hardware and game rollouts.",
      },
      {
        href: "/dlss-5-evidence-tracker",
        title: "DLSS 5 evidence tracker",
        description: "Claim-by-claim status for hardware, games, dates, and feature splits.",
      },
      {
        href: "/dlss-5-games",
        title: "DLSS 5 games",
        description: "Play NBA 2K27 now, or check which other titles have only been announced.",
      },
    ],
  },
  {
    title: "Feature explainers",
    description:
      "Understand what each graphics setting changes before choosing a quality or performance mode.",
    links: [
      {
        href: "/dlss-5-comparison",
        title: "DLSS 5 on vs off comparison",
        description: "Four before-and-after sliders with heatmaps, measured changes, and the FPS cost.",
      },
      {
        href: "/dlss-5-neural-rendering",
        title: "DLSS 5 Neural Rendering",
        description: "What 3D-guided rendering means and how game data controls the output.",
      },
      {
        href: "/dlss-4-5-ray-reconstruction",
        title: "DLSS 4.5 Ray Reconstruction",
        description: "All-RTX support, setup, and 30 NVIDIA App profiles for Ray Reconstruction overrides.",
      },
      {
        href: "/dlss-4-5-dynamic-mfg-6x",
        title: "DLSS 4.5 Dynamic MFG 6X",
        description: "What is available now for compatible RTX 50 setups.",
      },
      {
        href: "/dlss-frame-generation-vs-multi-frame-generation",
        title: "Frame Generation vs Multi Frame Generation",
        description: "Separate RTX 40 Frame Generation from RTX 50 MFG and Dynamic MFG.",
      },
    ],
  },
  {
    title: "Game-specific DLSS 5 guides",
    description:
      "Setup and troubleshooting for games where DLSS 5 is live. Announced titles stay on the games tracker until a patch ships and the setting can be verified.",
    links: [
      {
        href: "/games/nba-2k27-dlss-5",
        title: "NBA 2K27 DLSS 5",
        description: "Driver 616.64, DLSS Neural Rendering, F9, RTX 50 support, and RTX 40 status.",
      },
      {
        href: "/games/hogwarts-legacy-dlss-5",
        title: "Hogwarts Legacy DLSS 5",
        description: "Live since November 5: Display Settings path, Shift+Alt+B toggle, driver 621.14, and tested FPS cost.",
      },
      {
        href: "/games/war-thunder-dlss-5",
        title: "War Thunder DLSS 5",
        description: "Where to turn it on, on/off images, real FPS by RTX 50 card, and when to leave it off.",
      },
      {
        href: "/games/where-winds-meet-dlss-5",
        title: "Where Winds Meet DLSS 5",
        description: "Live since November 23: Driver 621.24 WHQL, customizable Wuxia visual controls, and RTX 50 / RTX 40 status.",
      },
      {
        href: "/games/cyberpunk-2077-dlss-5",
        title: "Cyberpunk 2077 and DLSS 5",
        description: "No official support: what the mods cost in FPS, and the best DLSS 4.5 settings per GPU.",
      },
    ],
  },
  {
    title: "Developer and platform notes",
    description:
      "These pages are for readers comparing engine integration and DLSS generations rather than checking one GPU model.",
    links: [
      {
        href: "/dlss-5-unreal-engine",
        title: "DLSS 5 Unreal Engine status",
        description: "Current DLSS 4.5 plugin support and what remains unknown for DLSS 5.",
      },
      {
        href: "/dlss-5-vs-dlss-4-5",
        title: "DLSS 5 vs DLSS 4.5",
        description: "Neural Rendering versus the current Super Resolution and MFG stack.",
      },
    ],
  },
];

const startPaths = [
  {
    title: "If you are buying a GPU",
    href: "/dlss-supported-cards",
    copy: "Start with the current feature matrix, then check DLSS 4.5 or DLSS 5 status before treating any upgrade as final.",
  },
  {
    title: "If you are checking a rumor",
    href: "/dlss-5-evidence-tracker",
    copy: "Use the evidence tracker to see whether the claim is confirmed, planned, unsupported, or only inferred from current DLSS behavior.",
  },
  {
    title: "If you are comparing features",
    href: "/dlss-5-vs-dlss-4-5",
    copy: "Read the DLSS 5 vs 4.5 guide to separate Neural Rendering from Super Resolution, Frame Generation, and Dynamic MFG.",
  },
];

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          DLSS 5 Checker
        </Link>
        <span className="mx-2">/</span>
        <span>Guides</span>
      </nav>

      <header className="mb-10 max-w-3xl">
        <p className="mb-3 text-sm font-semibold text-blue-400">Independent DLSS guide index</p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          DLSS 5 Guides
        </h1>
        <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
          Find supported games, install the right driver, and choose the DLSS settings
          available on your GPU.
        </p>
        <p className="leading-relaxed text-foreground/80">
          DLSS 5 is available in four games on RTX 50 desktop and laptop GPUs and RTX Spark.
          Start with the setup guide if you want to turn it on, or check the hardware
          and games lists before upgrading. Announced games are listed separately
          from games you can play with Neural Rendering today.
        </p>
      </header>

      <section className="mb-10 rounded-lg border border-border p-5">
        <h2 className="mb-4 text-2xl font-bold">Start here if...</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {startPaths.map((path) => (
            <Link
              key={path.href}
              href={path.href}
              className="rounded-lg bg-muted/25 p-4 transition-colors hover:bg-muted/40"
            >
              <div className="mb-2 font-semibold text-blue-400">{path.title}</div>
              <p className="text-sm leading-relaxed text-muted-foreground">{path.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-8">
        {guideGroups.map((group) => (
          <section key={group.title}>
            <div className="mb-4">
              <h2 className="text-2xl font-bold">{group.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.description}
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
                >
                  <div className="mb-2 font-semibold">{link.title}</div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
