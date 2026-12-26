import type { Metadata } from "next";
import Link from "next/link";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { getGpuRetailerLinks } from "@/lib/affiliates";
import { OG_IMAGE_DE } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/de/dlss-5-release";
const TITLE = "DLSS 5 Release: Datum, Spiele-Termine & RTX-40-Stand";
const DESCRIPTION =
  "DLSS 5 Release war am 3./4. September 2026 für RTX 50. Alle 4 Live-Spiele, Treiber-Termine, Zeitplan 2026 und aktueller Stand zum RTX-40-Release im Blick.";
const CHECKED = "2026-12-26";
const CHECKED_LABEL = "26. Dezember 2026";

const SOURCES = {
  nvidiaDlss: "https://www.nvidia.com/de-de/geforce/technologies/dlss/",
  nvidiaLaunch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  nvidiaDriver:
    "https://www.nvidia.com/en-in/geforce/news/nba-2k27-dlss-5-3d-guided-neural-rendering-geforce-game-ready-driver/",
  nvidiaDlss45:
    "https://www.nvidia.com/en-us/geforce/news/dlss-4-5-dynamic-multi-frame-generation-6x-mode-released/",
  nvidiaDev: "https://developer.nvidia.com/rtx/dlss",
  nvidiaOctober:
    "https://www.nvidia.com/en-us/geforce/news/dlss-5-faster-ai-model-hogwarts-legacy-rtx-spark-laptops/",
  nvidiaNovember:
    "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  nvidiaWarThunder:
    "https://www.nvidia.com/en-us/geforce/news/war-thunder-dlss-5-3d-guided-neural-rendering-out-now/",
  rtx40Faq:
    "https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/",
  tpu61742:
    "https://www.techpowerup.com/353425/nvidia-releases-geforce-617-42-whql-game-ready-drivers",
  dsoWwm:
    "https://www.dsogaming.com/articles/where-winds-meet-has-the-best-official-dlss-5-implementation/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/de/dlss-5-release",
    languages: {
      en: "https://www.dlss5.net/dlss-5-release-date",
      de: PAGE_URL,
      "x-default": "https://www.dlss5.net/dlss-5-release-date",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: PAGE_URL,
    locale: "de_DE",
    images: [OG_IMAGE_DE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_DE.url],
  },
};

type GameDateRow = {
  game: string;
  href?: string;
  hrefLang?: string;
  date: string;
  driver: string;
  status: "Live" | "Angekündigt";
};

const gameDates: GameDateRow[] = [
  {
    game: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    hrefLang: "en",
    date: "3./4. September 2026",
    driver: "616.64 WHQL+",
    status: "Live",
  },
  {
    game: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    hrefLang: "en",
    date: "5. November 2026",
    driver: "621.14+",
    status: "Live",
  },
  {
    game: "War Thunder",
    date: "12. November 2026",
    driver: "Eagle's Shadow + 621.14+",
    status: "Live",
  },
  {
    game: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    hrefLang: "en",
    date: "23./24. November 2026",
    driver: "621.24 WHQL+",
    status: "Live",
  },
  {
    game: "Starfield",
    date: "Kein Datum",
    driver: "Noch kein Patch",
    status: "Angekündigt",
  },
  {
    game: "Resident Evil Requiem",
    date: "Kein Datum",
    driver: "Noch kein Patch",
    status: "Angekündigt",
  },
  {
    game: "Assassin's Creed Shadows",
    date: "Kein Datum",
    driver: "Noch kein Patch",
    status: "Angekündigt",
  },
  {
    game: "The Elder Scrolls IV: Oblivion Remastered",
    date: "Kein Datum",
    driver: "Noch kein Patch",
    status: "Angekündigt",
  },
  {
    game: "AION 2, Phantom Blade Zero, NARAKA: BLADEPOINT & Delta Force",
    date: "Kein Datum",
    driver: "Noch kein Patch",
    status: "Angekündigt",
  },
];

const gpuDates = [
  {
    gpu: "GeForce RTX 50 (Desktop & Laptop)",
    date: "Seit 3./4. Sept. 2026 live",
    badge: "border-green-500/30 bg-green-500/10 text-green-300",
    note: "Sofort verfügbar in allen acht DLSS-5-Spielen (von RTX 5050 bis RTX 5090).",
  },
  {
    gpu: "RTX Spark Notebooks",
    date: "Seit Oktober 2026 live",
    badge: "border-green-500/30 bg-green-500/10 text-green-300",
    note: "Ab dem schnelleren Oktober-Modell offiziell von NVIDIA unterstützt.",
  },
  {
    gpu: "GeForce NOW Ultimate (Cloud RTX 5080, EU/DE)",
    date: "Seit 3./4. Sept. 2026 live",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    note: "Bestätigt für NBA 2K27, Hogwarts Legacy und Where Winds Meet auf europäischen NVIDIA-Servern.",
  },
  {
    gpu: "GeForce RTX 40 Serie",
    date: "Geplant – kein Datum",
    badge: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
    note: "Laut NVIDIA weiterhin nach Optimierungen auf RTX 50 geplant, aber bisher in keinem Update freigeschaltet.",
  },
  {
    gpu: "RTX 30, RTX 20, GTX, AMD Radeon & Intel Arc",
    date: "Kein Release angekündigt",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    note: "Kein offizieller DLSS-5-Zeitplan. Ältere RTX-Karten behalten DLSS 4.5 Super Resolution und Ray Reconstruction.",
  },
];

const timelineRows = [
  {
    date: "16. März 2026",
    event: "Offizielle GTC-Ankündigung",
    detail:
      "NVIDIA stellt DLSS 5 als 3D-Guided Neural Rendering für fotorealistische Beleuchtung und Materialien in Echtzeit vor.",
    sourceLabel: "NVIDIA Launch-Meldung",
    href: SOURCES.nvidiaLaunch,
  },
  {
    date: "31. März 2026",
    event: "DLSS 4.5 Update geht live",
    detail:
      "Dynamic Multi Frame Generation (6X) startet über die NVIDIA App für den bestehenden DLSS-4.5-Stack – getrennt von DLSS 5.",
    sourceLabel: "NVIDIA DLSS-4.5-Artikel",
    href: SOURCES.nvidiaDlss45,
  },
  {
    date: "Mai 2026",
    event: "Entwickler-SDK aktualisiert",
    detail:
      "NVIDIA aktualisiert DLSS-4.5-Plugins für die Unreal Engine; erste Studios bereiten die Neural-Rendering-Integration vor.",
    sourceLabel: "NVIDIA Developer DLSS",
    href: SOURCES.nvidiaDev,
  },
  {
    date: "3./4. Sept. 2026",
    event: "DLSS 5 Spieler-Release (NBA 2K27)",
    detail:
      "Weltweiter Start am 3. September um 21:00 Uhr PDT (4. September, 6:00 Uhr MESZ in Deutschland) mit Game-Ready-Treiber 616.64 WHQL auf RTX 50 und GeForce NOW Ultimate.",
    sourceLabel: "NVIDIA Treiber-Meldung",
    href: SOURCES.nvidiaDriver,
  },
  {
    date: "6. Oktober 2026",
    event: "Game-Ready-Treiber 617.42 WHQL",
    detail:
      "Aktualisierter Game-Ready-Treiber mit unverändertem DLSS-5-Pfad für NBA 2K27 vor dem großen Oktober-Modell-Update.",
    sourceLabel: "TechPowerUp 617.42",
    href: SOURCES.tpu61742,
  },
  {
    date: "16. Oktober 2026",
    event: "Schnelleres Oktober-Modell",
    detail:
      "NVIDIA liefert ein rund 24 % leichteres Modell (~118 Mio. Parameter, ~20 % weniger 4K-VRAM, etwa halbe GPU-Rechenzeit) für NBA 2K27, RTX 50, RTX Spark und GeForce NOW aus – ohne RTX 40.",
    sourceLabel: "NVIDIA Oktober-Update",
    href: SOURCES.nvidiaOctober,
  },
  {
    date: "23. Oktober 2026",
    event: "RTX Remix erhält DLSS 5",
    detail:
      "Modding-Plattform RTX Remix bekommt Neural Rendering für Klassiker-Remaster – ein Entwickler-Tool, kein automatischer Patch für Originalspiele.",
    sourceLabel: "NVIDIA Oktober-Update",
    href: SOURCES.nvidiaOctober,
  },
  {
    date: "5. November 2026",
    event: "Hogwarts Legacy startet",
    detail:
      "Zweites offizielles DLSS-5-Spiel auf RTX 50, RTX Spark und GeForce NOW Ultimate (Treiber 621.14, Tastenkürzel Shift+Alt+B).",
    sourceLabel: "NVIDIA November-Artikel",
    href: SOURCES.nvidiaNovember,
  },
  {
    date: "12. November 2026",
    event: "War Thunder startet",
    detail:
      "Drittes Live-Spiel im großen Update „Eagle's Shadow“ für RTX 50 und RTX Spark.",
    sourceLabel: "NVIDIA War-Thunder-News",
    href: SOURCES.nvidiaWarThunder,
  },
  {
    date: "23./24. Nov. 2026",
    event: "Where Winds Meet startet",
    detail:
      "Viertes bestätigtes Live-Spiel (23. Nov. Nordamerika, 24. Nov. Europa) mit Game-Ready-Treiber 621.24 WHQL auf RTX 50, RTX Spark und GeForce NOW Ultimate.",
    sourceLabel: "DSOGaming Testbericht",
    href: SOURCES.dsoWwm,
  },
];

const faqItems = [
  {
    question: "Wann war der offizielle DLSS 5 Release in Deutschland?",
    answer:
      "Der offizielle Release von DLSS 5 erfolgte am 3. September 2026 um 21:00 Uhr US-Pazifikzeit – in Deutschland, Österreich und der Schweiz also am 4. September 2026 um 6:00 Uhr MESZ. Den Anfang machte NBA 2K27 auf GeForce-RTX-50-Grafikkarten und GeForce NOW Ultimate.",
  },
  {
    question: "Kann ich DLSS 5 jetzt schon herunterladen?",
    answer:
      "Einen eigenständigen DLSS-5-Installer gibt es nicht. Du brauchst eine unterstützte RTX-50- oder RTX-Spark-GPU, den aktuellen NVIDIA Game-Ready-Treiber (mindestens 621.24 WHQL für die vier Spiele auf NVIDIAs Liste; NVIDIA führt für 621.47 WHQL Windows 10 64-Bit und Windows 11) sowie den offiziellen Patch des jeweiligen Spiels.",
  },
  {
    question: "Wann erscheint DLSS 5 für RTX-40-Grafikkarten?",
    answer:
      "Stand 10. Dezember 2026 gibt es keinen öffentlichen Termin. NVIDIA bezeichnet den RTX-40-Support in den offiziellen FAQ weiterhin als geplant nach weiteren Optimierungen auf RTX 50, hat aber weder das Oktober-Modell noch die November-Spiele für RTX 40 freigegeben.",
  },
  {
    question: "Wann bekommen Starfield oder Resident Evil Requiem DLSS 5?",
    answer:
      "Für beide Titel hat weder NVIDIA noch der jeweilige Publisher bisher ein Veröffentlichungsdatum genannt. Beide wurden im März 2026 als Partner genannt, verfügen Stand 10. Dezember 2026 aber über keinen Live-Patch.",
  },
  {
    question: "Welche Spiele unterstützen DLSS 5 bereits heute?",
    answer:
      "Acht PC-Spiele bieten DLSS 5 Neural Rendering im Spielmenü: NBA 2K27 (seit 3./4. September), Metro 2033 Redux und Metro: Last Light Redux (seit 22. Oktober), Hogwarts Legacy (seit 5. November), War Thunder (seit 12. November), Assetto Corsa Rally (seit 19. November), Where Winds Meet (seit 23./24. November) und Assetto Corsa EVO (seit 9. Dezember 2026).",
  },
  {
    question: "Kommt DLSS 5 für RTX 30, AMD Radeon oder PS5 später nach?",
    answer:
      "Nein, dafür existiert kein offizieller Zeitplan. NVIDIA hat keine Pläne für RTX 30, RTX 20 oder GTX genannt, und AMD-GPUs sowie PS5 und Xbox können proprietäres DLSS technisch nicht lokal ausführen. Ohne RTX 50 bleibt GeForce NOW Ultimate der einzige offizielle Weg.",
  },
];

export default function GermanDlss5ReleasePage() {
  const rtx5060TiLinks = getGpuRetailerLinks(
    { id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" },
    "de",
  );
  const rtx5070LaptopLinks = getGpuRetailerLinks(
    { id: "rtx-5070-laptop", name: "NVIDIA GeForce RTX 5070 Laptop GPU" },
    "de",
  );

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": PAGE_URL,
      },
      inLanguage: "de",
      datePublished: "2026-12-10",
      dateModified: CHECKED,
      image: OG_IMAGE_DE.url,
      author: {
        "@type": "Person",
        name: "liuyan-wjy",
        url: "https://www.dlss5.net/about",
      },
      publisher: {
        "@type": "Organization",
        name: "DLSS 5 Checker",
        url: "https://www.dlss5.net",
      },
      about: [
        "DLSS 5 Release",
        "DLSS 5 Release Datum",
        "DLSS 5 RTX 40 Release",
        "DLSS 5 Spiele Termine 2026",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "DLSS 5 Grafikkarten",
          item: "https://www.dlss5.net/de/dlss-5-grafikkarten",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "DLSS 5 Release & Termine",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "de",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <Link href="/de/dlss-5-grafikkarten" className="hover:text-foreground">
            DLSS 5 Grafikkarten
          </Link>
          <span className="mx-2">/</span>
          <span>Release &amp; Termine</span>
        </nav>

        <nav aria-label="Sprache" className="mb-4 flex flex-wrap items-center gap-x-4 text-sm text-muted-foreground">
          <span aria-current="page" className="font-medium text-foreground">
            Deutsch
          </span>
          <Link href="/dlss-5-release-date" hrefLang="en" lang="en" className="inline-flex min-h-11 items-center hover:text-foreground">
            English
          </Link>
        </nav>

        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold text-blue-400">
            Geprüft am <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
          </p>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            DLSS 5 Release: Starttermin, Live-Spiele &amp; RTX-40-Zeitplan
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Kurzantwort: <strong className="text-foreground">DLSS 5 ist bereits erschienen.</strong> Der
            offizielle Start war am <strong className="text-foreground">3. September 2026</strong>{" "}
            (in Deutschland am <strong className="text-foreground">4. September 2026 um 6:00 Uhr MESZ</strong>)
            mit <em>NBA 2K27</em> auf GeForce RTX 50. Inzwischen ist es in acht Spielen verfügbar –
            für die <strong className="text-foreground">RTX-40-Serie</strong> steht ein konkretes Datum
            jedoch weiterhin aus.
          </p>
        </header>

        <section className="mb-10 grid gap-4 md:grid-cols-3" aria-label="Release-Überblick">
          <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-5">
            <h2 className="mb-2 font-bold text-foreground">Offizieller Start</h2>
            <p className="text-sm leading-relaxed text-foreground/80">
              3. September 2026 (21:00 PDT) bzw. <strong>4. September 2026 (6:00 MESZ)</strong> mit
              Game-Ready-Treiber 616.64 WHQL.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card/40 p-5">
            <h2 className="mb-2 font-bold text-foreground">Jetzt live (8 Spiele)</h2>
            <p className="text-sm leading-relaxed text-foreground/80">
              NBA 2K27 (3./4. Sept.), Hogwarts Legacy (5. Nov.), War Thunder (12. Nov.) und Where
              Winds Meet (23./24. Nov.). Dazu kommen zwei Metro-Redux-Spiele, Assetto Corsa Rally und
              Assetto Corsa EVO.
            </p>
          </div>
          <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-5">
            <h2 className="mb-2 font-bold text-foreground">Noch ohne Termin</h2>
            <p className="text-sm leading-relaxed text-foreground/80">
              RTX 40 ist geplant, aber ohne Release-Datum. Auch Starfield, Resident Evil Requiem und
              weitere angekündigte Spiele warten auf Patches.
            </p>
          </div>
        </section>

        <section id="spiele-termine" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-bold">DLSS 5 Release nach Spiel: Live vs. angekündigt</h2>
          <p className="mb-4 leading-relaxed text-foreground/80">
            Jedes Spiel schaltet DLSS 5 Neural Rendering erst über ein eigenes Spiel-Update und einen
            passenden NVIDIA-Treiber frei. Eine Nennung in NVIDIAs März-Ankündigung bedeutet nicht,
            dass das Menü bereits im Spiel vorhanden ist.
          </p>
          <ul className="divide-y divide-border rounded-xl border border-border bg-card/40">
            {gameDates.map((row) => (
              <li
                key={row.game}
                className="flex flex-col gap-2 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-foreground">
                    {row.href ? (
                      <Link href={row.href} lang={row.hrefLang} className="text-blue-400 hover:underline">
                        {row.game}
                      </Link>
                    ) : (
                      row.game
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">Treiber / Stand: {row.driver}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="text-foreground/85">{row.date}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      row.status === "Live"
                        ? "bg-green-500/15 text-green-400"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Alle Spielmenüs, Tastenkürzel und Quellen findest du in unserer{" "}
            <Link href="/de/dlss-5-spiele" className="text-blue-400 hover:underline">
              deutschen DLSS-5-Spiele-Übersicht
            </Link>
            .
          </p>
        </section>

        <section id="grafikkarten-termine" className="mb-10 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-bold">DLSS 5 Release nach Grafikkarte &amp; Plattform</h2>
          <div className="space-y-3">
            {gpuDates.map((item) => (
              <div key={item.gpu} className="rounded-xl border border-border bg-card/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{item.gpu}</h3>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.badge}`}>
                    {item.date}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Mehr Details pro Plattform:{" "}
            <Link href="/de/dlss-5-grafikkarten" className="text-blue-400 hover:underline">
              Grafikkarten-Check (RTX 50/40/30)
            </Link>
            ,{" "}
            <Link href="/de/dlss-5-amd" className="text-blue-400 hover:underline">
              AMD Radeon
            </Link>{" "}
            und{" "}
            <Link href="/de/dlss-5-ps5" className="text-blue-400 hover:underline">
              PS5, Switch 2 &amp; Konsolen
            </Link>
            .
          </p>

          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
            placement="de-release-guide"
            locale="de"
            heading="DLSS 5 direkt spielen: RTX-50-Preise bei Amazon.de oder GeForce NOW Ultimate"
            featuredLinks={[...rtx5060TiLinks, ...rtx5070LaptopLinks]}
          />
        </section>

        <section id="zeitplan" className="mb-10 scroll-mt-24">
          <h2 className="mb-3 text-2xl font-bold">Kompletter DLSS-5-Zeitplan 2026 mit Belegen</h2>
          <p className="mb-4 leading-relaxed text-foreground/80">
            Die Chronik trennt Ankündigungen sauber von tatsächlichen Treiber- und Spiel-Releases.
            Jeder Meilenstein verweist direkt auf die jeweilige Originalquelle.
          </p>

          <div className="space-y-3 md:hidden">
            {timelineRows.map((row) => (
              <div
                key={`${row.date}-${row.event}`}
                className="rounded-xl border border-border bg-card/40 p-4 text-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-foreground">{row.event}</p>
                  <span className="text-xs font-medium text-blue-400">{row.date}</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-foreground/80">{row.detail}</p>
                <p className="mt-2 text-xs">
                  Quelle:{" "}
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    {row.sourceLabel}
                  </a>
                </p>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-xl border border-border md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 text-foreground">
                <tr>
                  <th scope="col" className="p-3.5 font-semibold">Datum</th>
                  <th scope="col" className="p-3.5 font-semibold">Meilenstein</th>
                  <th scope="col" className="p-3.5 font-semibold">Bedeutung für Spieler</th>
                  <th scope="col" className="p-3.5 font-semibold">Quelle</th>
                </tr>
              </thead>
              <tbody>
                {timelineRows.map((row) => (
                  <tr key={`${row.date}-${row.event}`} className="border-t border-border/70 align-top">
                    <th scope="row" className="p-3.5 whitespace-nowrap font-medium text-foreground">
                      {row.date}
                    </th>
                    <td className="p-3.5 font-medium text-foreground/95">{row.event}</td>
                    <td className="p-3.5 leading-relaxed text-foreground/80">{row.detail}</td>
                    <td className="p-3.5 whitespace-nowrap">
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        {row.sourceLabel}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="rtx-40-stand" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-foreground">
            Warum RTX 40 noch kein DLSS-5-Datum hat – und was das Oktober-Modell verrät
          </h2>
          <p>
            Viele Besitzer einer RTX 4060, RTX 4070 oder RTX 4090 warten seit September auf einen
            Freigabetermin. In der{" "}
            <a
              href={SOURCES.rtx40Faq}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              offiziellen NVIDIA-FAQ zu DLSS 5
            </a>{" "}
            heißt es unverändert, dass RTX-40-Unterstützung nach den Optimierungen auf RTX 50
            vorgesehen ist – ein Quartal oder Monat nennt NVIDIA nicht.
          </p>
          <p>
            Das Muster im Herbst 2026 zeigt, wie NVIDIA vorgeht: Am 16. Oktober wurde zuerst das
            Neural-Rendering-Modell selbst verschlankt (rund 24 % weniger Parameter, rund 20 %
            weniger 4K-VRAM-Bedarf und etwa halbe GPU-Rechenzeit gegenüber September). Erst danach
            folgten die Termine für <em>Hogwarts Legacy</em>, <em>War Thunder</em> und{" "}
            <em>Where Winds Meet</em>. Solange NVIDIA keinen vergleichbaren Blog-Beitrag mit
            konkreter RTX-40-Treiberfreigabe veröffentlicht, bleibt RTX 40 auf dem Status „geplant“.
          </p>
          <p>
            Wichtige Praxisgrenze für Windows-PCs: NVIDIA listet für den aktuellen Game-Ready-Treiber
            621.47 WHQL zwar Windows 10 64-Bit und Windows 11, ein verfügbarer Treiber garantiert aber
            nicht, dass jedes Spiel DLSS 5 unter Windows 10 unterstützt. Lade außerdem niemals angebliche „DLSS 5
            RTX 40 Unlocker“ oder DLL-Pakete von Drittseiten – wie die Einrichtung offiziell läuft,
            zeigt unsere{" "}
            <Link href="/de/dlss-5-aktivieren" className="text-blue-400 hover:underline">
              Anleitung zu DLSS 5 Download &amp; Aktivierung
            </Link>
            ; typische Risiken inoffizieller Tools fassen wir im{" "}
            <Link href="/dlss-5-mods" lang="en" className="text-blue-400 hover:underline">
              englischen Risiko-Guide zu DLSS-5-Mods
            </Link>{" "}
            zusammen.
          </p>
        </section>

        <section className="mb-10 rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-5">
          <h2 className="mb-2 text-xl font-bold text-foreground">
            Was ändert den Status auf dieser Seite?
          </h2>
          <p className="text-sm leading-relaxed text-foreground/80">
            Wir aktualisieren diese Release-Übersicht erst, sobald NVIDIA oder ein Spielestudio eine
            prüfbare Primärquelle veröffentlicht: ein konkretes RTX-40-Startdatum, offizielle
            Patch-Notes für ein weiteres Live-Spiel (z. B. Starfield oder Resident Evil Requiem) oder
            eine geänderte offizielle Hardware-Matrix. Gerüchte, Foren-Leaks oder inoffizielle
            DLL-Uploads ändern den Status nicht.
          </p>
        </section>

        <div className="mb-10 rounded-xl border border-blue-500/30 bg-blue-500/5 p-5">
          <p className="font-semibold text-foreground">
            Sofort prüfen, ob deine Grafikkarte schon dabei ist
          </p>
          <p className="mt-1 text-sm text-foreground/80">
            Gib dein genaues Desktop- oder Laptop-Modell im interaktiven Checker ein oder vergleiche
            alle Generationen auf Deutsch.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href="/"
              lang="en"
              className="inline-flex min-h-11 items-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Interaktiven GPU-Checker öffnen (EN) →
            </Link>
            <Link
              href="/de/dlss-5-grafikkarten"
              className="inline-flex min-h-11 items-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-blue-400 hover:text-blue-400"
            >
              Deutsche Grafikkarten-Liste ansehen
            </Link>
          </div>
        </div>

        <UpdateAlertForm
          locale="de"
          defaultTopics={["rtx40", "games"]}
          sourcePage="/de/dlss-5-release"
          heading="Benachrichtigung bei RTX-40-Release oder neuem DLSS-5-Spiel"
        />

        <section id="faq" className="mb-10 scroll-mt-24 space-y-5">
          <h2 className="text-2xl font-bold">Häufige Fragen zum DLSS-5-Release</h2>
          {faqItems.map((item) => (
            <div key={item.question} className="rounded-lg border border-border/80 p-4">
              <h3 className="mb-1.5 font-semibold text-foreground">{item.question}</h3>
              <p className="text-sm leading-relaxed text-foreground/80">{item.answer}</p>
            </div>
          ))}
        </section>

        <section className="mb-10 grid gap-3 sm:grid-cols-2">
          <Link
            href="/de/dlss-5-grafikkarten"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5: Unterstützte Grafikkarten</div>
            <p className="text-sm text-muted-foreground">
              RTX 50, RTX 40, RTX 30, GTX, AMD und Intel im direkten Status-Vergleich.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-spiele"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS-5-Spiele-Liste (2026)</div>
            <p className="text-sm text-muted-foreground">
              Alle 4 bestätigten Live-Spiele, Treiber und angekündigte Titel im Detail.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-aktivieren"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 herunterladen &amp; aktivieren</div>
            <p className="text-sm text-muted-foreground">
              Treiber 621.24 WHQL, Menüs je Spiel und Lösungen bei fehlender Option.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-ps5"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 auf PS5, Switch 2 &amp; Xbox</div>
            <p className="text-sm text-muted-foreground">
              Warum Konsolen kein DLSS 5 erhalten, PSSR-Vergleich und GeForce NOW.
            </p>
          </Link>
        </section>

        <section className="text-sm leading-relaxed text-muted-foreground">
          <h2 className="mb-3 text-xl font-bold text-foreground">Offizielle Quellen &amp; Belege</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <a
                href={SOURCES.nvidiaDlss}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: Offizielle DLSS-Übersicht (DE)
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaLaunch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: DLSS 5 3D-Guided Neural Rendering Launch-Artikel
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaOctober}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: Schnelleres Oktober-Modell, RTX Spark &amp; RTX Remix
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaNovember}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: November-Start von Hogwarts Legacy, War Thunder &amp; Where Winds Meet
              </a>
            </li>
            <li>
              <a
                href={SOURCES.rtx40Faq}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA Forum: Offizielle DLSS-5-FAQ zum RTX-40-Status
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Autor: <Link href="/about" rel="author" className="text-blue-400 hover:underline">liuyan-wjy</Link>{" "}
            · Zuletzt geprüft am <time dateTime={CHECKED}>{CHECKED_LABEL}</time>. Unabhängiges
            Projekt ohne Verbindung zu NVIDIA.
          </p>
        </section>
      </main>
    </>
  );
}
