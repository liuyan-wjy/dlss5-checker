import type { Metadata } from "next";
import Link from "next/link";
import { Check, Server, Smartphone, Wifi, X } from "lucide-react";
import ArticleTrustBlock from "@/components/ArticleTrustBlock";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { OG_IMAGE_MOBILE } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/dlss-5-mobile";
const TITLE = "DLSS 5 on Mobile: Android, iPhone and APK Explained";
const DESCRIPTION =
  "There is no DLSS 5 APK or iPhone app. See how to spot a fake download, and how to stream real DLSS 5 games to an Android phone or iPhone, with data use.";
const CHECKED = "2026-12-26";
const CHECKED_LABEL = "December 26, 2026";

const SOURCES = {
  gfnRequirements: "https://www.nvidia.com/en-us/geforce-now/system-reqs/",
  gfnPlans: "https://www.nvidia.com/en-us/geforce-now/memberships/",
  gfnDownload: "https://www.nvidia.com/en-us/geforce-now/download/",
  dlss5: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  playProtect: "https://support.google.com/android/answer/2812853",
  windsMeetMobile: "https://wherewindsmeetgame.com/news/official/MobileFAQ.html",
  hexen: "https://framesgames.com/hexen-dlss-5-snapdragon-x2/",
  armNss: "https://www.androidauthority.com/arm-neural-technology-demo-explained-3675798/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/dlss-5-mobile" },
  openGraph: { images: [OG_IMAGE_MOBILE], title: TITLE, description: DESCRIPTION, type: "article", url: PAGE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE_MOBILE.url] },
};

const verdicts = [
  { label: "DLSS 5 APK", value: "Does not exist", ok: false },
  { label: "DLSS 5 iPhone app", value: "Does not exist", ok: false },
  { label: "DLSS 5 on the phone's chip", value: "Not possible today", ok: false },
  { label: "Streaming DLSS 5 games", value: "Works with GeForce NOW Ultimate", ok: true },
];

const jumpLinks = [
  { href: "#apk", label: "APK check" },
  { href: "#stream", label: "Play on your phone" },
  { href: "#data", label: "Speed and data" },
  { href: "#games", label: "Games" },
  { href: "#alternatives", label: "Phone upscalers" },
  { href: "#faq", label: "FAQ" },
];

const streamPath = [
  { icon: Server, title: "NVIDIA's server", text: "An RTX 5080 class PC runs the game and DLSS 5." },
  { icon: Wifi, title: "Your connection", text: "The finished picture arrives as video." },
  { icon: Smartphone, title: "Your phone", text: "It shows the video and sends back your controls." },
];

const redFlags = [
  { sign: "A file called DLSS 5 APK, DLSS 5 Mobile or DLSS 5 for Android", why: "NVIDIA has never released one, so the file is something else." },
  { sign: "A ZIP or RAR with a password in the video description", why: "The password stops antivirus tools from looking inside." },
  { sign: "You are asked to turn off Play Protect or root the phone", why: "Both remove the protection that would catch a harmful app." },
  { sign: "You must finish a survey or install another app first", why: "The page earns money from the offers. There is usually no file at the end." },
  { sign: "It promises DLSS 5 in Roblox, Free Fire or PUBG Mobile", why: "None of these games has official DLSS 5 on any device." },
];

const alreadyInstalled = [
  "Uninstall the app. If Android refuses, check whether it is listed as a device admin app in the security settings and remove it there first.",
  "Open the Play Store, tap your profile picture, then Play Protect, and run a scan.",
  "Change the passwords you typed on the phone since then, starting with email and banking, from another device.",
];

const devices = [
  {
    name: "Android phone or tablet",
    needs: "Android 7.0 or newer, 1 GB of free memory, OpenGL ES 2.0",
    steps: [
      "Install GeForce NOW from Google Play.",
      "Sign in with an NVIDIA account that has an Ultimate membership or day pass.",
      "Pair a Bluetooth controller or use a clip-on gamepad.",
      "Start a DLSS 5 game and turn on Neural Rendering in its graphics settings.",
    ],
    tip: "On-screen controls exist, but they cover the picture and get tiring in longer sessions.",
  },
  {
    name: "iPhone or iPad",
    needs: "iOS or iPadOS 15.4 or newer, Safari and a gamepad",
    steps: [
      "Open play.geforcenow.com in Safari.",
      "Tap Share, then Add to Home Screen, and open it from there.",
      "Sign in with the Ultimate account and connect a gamepad.",
      "Start a DLSS 5 game and turn on Neural Rendering in its graphics settings.",
    ],
    tip: "It runs in the browser, so an App Store listing called DLSS 5 is not what you need.",
  },
];

/** NVIDIA's recommended speeds; data per hour = Mbps × 3600 s ÷ 8 bits ÷ 1000. */
const dataUse = [
  { quality: "720p, 60 FPS", mbps: 15 },
  { quality: "1080p, 60 FPS", mbps: 25 },
  { quality: "1440p, 120 FPS", mbps: 35 },
];
const gbPerHour = (mbps: number) => (mbps * 3600) / 8 / 1000;

const phoneGames = [
  { title: "Where Winds Meet", phone: "Yes, on Android and iOS since December 12, 2025", dlss: "Not in the phone version. PC and GeForce NOW only.", href: "/games/where-winds-meet-dlss-5" },
  { title: "War Thunder", phone: "War Thunder Mobile is a separate game", dlss: "Not in War Thunder Mobile. PC and GeForce NOW only.", href: "/games/war-thunder-dlss-5" },
  { title: "Hogwarts Legacy", phone: "No phone version", dlss: "PC and GeForce NOW only.", href: "/games/hogwarts-legacy-dlss-5" },
  { title: "NBA 2K27", phone: "The PC game itself is not on phones", dlss: "PC and GeForce NOW only.", href: "/games/nba-2k27-dlss-5" },
];

const phoneTech = [
  { name: "Snapdragon Game Super Resolution", maker: "Qualcomm", where: "Snapdragon phones", does: "Upscales a lower resolution image so the game runs faster." },
  { name: "Accuracy Super Resolution", maker: "Arm", where: "Many Android phones", does: "Upscaling that reuses earlier frames, based on AMD's FSR 2." },
  { name: "Neural Super Sampling", maker: "Arm", where: "Needs new Mali GPUs with neural accelerators", does: "AI upscaling. Arm shows 540p turned into 1080p in about 4 ms." },
  { name: "MetalFX", maker: "Apple", where: "iPhone, iPad and Mac", does: "Apple's upscaler, built into games that support it." },
];

const faqs = [
  {
    question: "Is there a DLSS 5 APK for Android?",
    answer: "No. NVIDIA has not released a DLSS 5 APK, and DLSS 5 needs an NVIDIA RTX graphics chip that phones do not have. Treat any file with that name as unsafe. The official way to see DLSS 5 on Android is the GeForce NOW app with an Ultimate membership.",
  },
  {
    question: "Can I use DLSS 5 on an iPhone?",
    answer: "Only by streaming. Open GeForce NOW in Safari on iOS 15.4 or newer, sign in with an Ultimate membership, connect a gamepad and start a supported game. The iPhone shows the video while an NVIDIA server runs DLSS 5.",
  },
  {
    question: "Can I get DLSS 5 on my phone for free?",
    answer: "No. War Thunder and Where Winds Meet are free to play, but DLSS 5 on GeForce NOW needs the paid Ultimate membership. NVIDIA also sells 24-hour day passes in many countries if you only want to try it.",
  },
  {
    question: "Does DLSS 5 work in Roblox on mobile?",
    answer: "No. Roblox is not on NVIDIA's list of DLSS 5 games on any device. Videos that offer DLSS 5 for Roblox lead to unofficial files, and running them can put both your device and your account at risk.",
  },
  {
    question: "Does a Snapdragon phone support DLSS 5?",
    answer: "No. In December 2026 a developer ran the DLSS 5 model on Snapdragon X2 laptops with Windows. That is an unofficial experiment for PCs and does not work on Android phones.",
  },
  {
    question: "How much data does streaming use?",
    answer: "Up to about 7 GB an hour at 720p, 11 GB at 1080p and 16 GB at 1440p and 120 FPS, based on NVIDIA's recommended speeds. Use Wi-Fi unless your mobile plan is unlimited.",
  },
];

export default function Dlss5MobilePage() {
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
      image: `https://www.dlss5.net${OG_IMAGE_MOBILE.url}`,
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "DLSS 5 on mobile", item: PAGE_URL },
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
  const maxMbps = Math.max(...dataUse.map((row) => row.mbps));

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">DLSS 5 Checker</Link>
        <span className="mx-2">/</span>
        <span>DLSS 5 on mobile</span>
      </nav>

      <header className="mb-8">
        <p className="mb-3 text-sm font-semibold text-blue-400">
          Checked <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
        </p>
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          DLSS 5 on mobile: what works on Android and iPhone
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          <strong className="text-foreground">There is no DLSS 5 app for phones, and any DLSS 5 APK is fake.</strong>{" "}
          DLSS 5 needs an NVIDIA RTX graphics chip. What you can do is stream a DLSS 5 game to your phone with GeForce NOW
          Ultimate.
        </p>
      </header>

      <ul className="mb-8 grid gap-3 sm:grid-cols-2">
        {verdicts.map((item) => (
          <li key={item.label} className={`flex items-center gap-3 rounded-lg border p-4 ${item.ok ? "border-green-500/40 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}>
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.ok ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`} aria-hidden="true">
              {item.ok ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            </span>
            <span className="leading-snug"><span className="block text-sm text-muted-foreground">{item.label}</span><span className="font-semibold">{item.value}</span></span>
          </li>
        ))}
      </ul>

      <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2 text-sm">
        {jumpLinks.map((item) => (
          <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 hover:border-blue-400">
            {item.label}
          </a>
        ))}
      </nav>

      <section id="apk" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Found a DLSS 5 APK? Check it here first</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          DLSS 5 is part of <a href={SOURCES.dlss5} className="text-blue-400 hover:underline">PC games and NVIDIA&apos;s PC driver</a>.
          It never comes as a phone download. One of these signs is enough to close the page.
        </p>
        <ul className="divide-y divide-border rounded-xl border border-red-500/30">
          {redFlags.map((item) => (
            <li key={item.sign} className="flex gap-3 p-4">
              <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
              <div>
                <p className="font-semibold leading-snug">{item.sign}</p>
                <p className="mt-1 leading-relaxed text-foreground/80">{item.why}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-xl border border-orange-500/40 bg-orange-500/5 p-5">
          <h3 className="mb-3 text-lg font-semibold">Already installed one?</h3>
          <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-foreground/90">
            {alreadyInstalled.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p className="mt-3 text-sm text-muted-foreground">
            Google explains the scan in its <a href={SOURCES.playProtect} className="text-blue-400 hover:underline">Play Protect help</a>.
          </p>
        </div>
      </section>

      <section id="stream" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">How to play DLSS 5 games on your phone</h2>
        <p className="mb-5 leading-relaxed text-foreground/80">
          With GeForce NOW the game runs on a PC in NVIDIA&apos;s data center. Your phone only plays the video, so even an older
          model is fast enough.
        </p>
        <ol className="mb-6 grid gap-3 sm:grid-cols-3">
          {streamPath.map((step, index) => (
            <li key={step.title} className="flex items-center gap-4 rounded-xl border border-blue-400/40 bg-blue-400/5 p-4 sm:flex-col sm:items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/20 text-blue-300"><step.icon className="h-6 w-6" aria-hidden="true" /></span>
              <div>
                <p className="font-semibold">{index + 1}. {step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="grid gap-4 sm:grid-cols-2">
          {devices.map((device) => (
            <div key={device.name} className="rounded-xl border border-border p-5">
              <h3 className="text-xl font-semibold">{device.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Needs: {device.needs}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-foreground/90">
                {device.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <p className="mt-4 rounded-lg bg-muted/40 p-3 text-sm leading-relaxed">{device.tip}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-foreground/80">
          <strong className="text-foreground">Pick the right plan.</strong> NVIDIA lists DLSS 5 for{" "}
          <a href={SOURCES.gfnPlans} className="text-blue-400 hover:underline">Ultimate members</a> on RTX 5080 servers. The
          free and Performance plans will not show the option. You also need to own the game, unless it is free to play.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Sources: <a href={SOURCES.gfnRequirements} className="text-blue-400 hover:underline">GeForce NOW system requirements</a>,{" "}
          <a href={SOURCES.gfnDownload} className="text-blue-400 hover:underline">official GeForce NOW downloads</a>.
        </p>
      </section>

      <section id="data" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">Internet speed and mobile data</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          A few hours can use up a monthly data plan. For most phones, 1080p at 60 FPS is the sensible choice: a higher
          resolution is hard to see on a small screen.
        </p>
        <figure className="rounded-xl border border-border p-4 sm:p-5">
          <dl className="space-y-4">
            {dataUse.map((row) => (
              <div key={row.quality}>
                <dt className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="font-semibold">{row.quality}</span><span className="text-sm text-muted-foreground">{row.mbps} Mbps</span></dt>
                <dd className="mt-1.5 flex items-center gap-3">
                  <span className="h-3 flex-1" aria-hidden="true"><span className="block h-3 rounded-sm bg-blue-400" style={{ width: `${(row.mbps / maxMbps) * 100}%` }} /></span>
                  <span className="w-28 text-right text-sm font-semibold tabular-nums">{Math.round(gbPerHour(row.mbps))} GB per hour</span>
                </dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Speeds are <a href={SOURCES.gfnRequirements} className="text-blue-400 hover:underline">NVIDIA&apos;s recommendations</a>.
            Data use is calculated from them, so real sessions can use less. 1440p at 120 FPS works on Android with Ultimate.
          </figcaption>
        </figure>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
          <li>Use 5 GHz Wi-Fi and stay in the same room as the router if you can.</li>
          <li>NVIDIA asks for less than 80 ms of delay to its data center. Lower feels better in fast games.</li>
          <li>GeForce NOW is not sold in every country, so check that it is available where you live before you pay.</li>
        </ul>
      </section>

      <section id="games" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">DLSS 5 games that also exist on phones</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          A phone version of the same game does not bring DLSS 5 with it.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {phoneGames.map((game) => (
            <div key={game.title} className="rounded-xl border border-border p-4">
              <h3 className="mb-2 font-semibold">{game.title}</h3>
              <dl className="space-y-2 text-sm leading-relaxed">
                <div><dt className="text-muted-foreground">On phones</dt><dd>{game.phone}</dd></div>
                <div><dt className="text-muted-foreground">DLSS 5</dt><dd>{game.dlss}</dd></div>
              </dl>
              <Link href={game.href} className="mt-1 inline-flex min-h-11 items-center text-blue-400 hover:underline">{game.title} DLSS 5 guide</Link>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Where Winds Meet shares progress between phone and PC, according to its{" "}
          <a href={SOURCES.windsMeetMobile} className="text-blue-400 hover:underline">official mobile FAQ</a>, so you can stream
          the PC version with the same character.
        </p>
      </section>

      <section id="alternatives" className="mb-12 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-bold">What phones use instead of DLSS</h2>
        <p className="mb-4 leading-relaxed text-foreground/80">
          Phone games have their own upscalers. The developer builds them in, so there is nothing for you to install. If a game
          has one, look for upscaling or super resolution in its graphics settings.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {phoneTech.map((item) => (
            <div key={item.name} className="rounded-xl border border-border p-4">
              <p className="text-sm font-semibold text-blue-300">{item.maker}</p>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="mt-2 leading-relaxed text-foreground/80">{item.does}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.where}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-foreground/80">
          These make a game run faster. DLSS 5 does the opposite: it spends performance to improve lighting and materials.{" "}
          <Link href="/dlss-5-neural-rendering" className="text-blue-400 hover:underline">How DLSS 5 Neural Rendering works</Link>.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          More on Arm&apos;s AI upscaler: <a href={SOURCES.armNss} className="text-blue-400 hover:underline">Android Authority</a>.
          The <a href={SOURCES.hexen} className="text-blue-400 hover:underline">Snapdragon X2 experiment</a> from December 17
          runs on Windows laptops, not on phones.
        </p>
      </section>

      <section id="plans" className="mb-12 scroll-mt-24">
        <UpgradeOptionsCard
          gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "unsupported" }}
          placement="en-mobile-guide"
          locale="en"
          heading="Stream DLSS 5 to your phone, or compare RTX 50 cards for a PC"
        />
        <p className="mt-3 leading-relaxed text-foreground/80">
          Using another device? See <Link href="/dlss-5-ps5" className="text-blue-400 hover:underline">DLSS 5 on PS5, Switch 2 and Mac</Link>.
          On a PC, start with the <Link href="/dlss-5-download" className="text-blue-400 hover:underline">official download and setup</Link>.
          For plan prices, see <Link href="/dlss-5-price" className="text-blue-400 hover:underline">what DLSS 5 costs</Link>.
        </p>
      </section>

      <section id="faq" className="mb-12 scroll-mt-24 space-y-5">
        <h2 className="text-2xl font-bold">DLSS 5 mobile FAQ</h2>
        {faqs.map((item) => (
          <div key={item.question}>
            <h3 className="mb-1 font-semibold">{item.question}</h3>
            <p className="leading-relaxed text-foreground/80">{item.answer}</p>
          </div>
        ))}
      </section>

      <ArticleTrustBlock reviewedAt={CHECKED} />
    </main>
  );
}
