import type { Metadata } from "next";
import Link from "next/link";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import VideoEmbed from "@/components/VideoEmbed";
import { getGpuRetailerLinks } from "@/lib/affiliates";
import { OG_IMAGE_DE } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/de/dlss-5-ps5";
const TITLE = "DLSS 5 auf PS5, PS5 Pro, Switch 2 & Xbox: Geht das?";
const DESCRIPTION =
  "Läuft DLSS 5 auf PS5, PS5 Pro, Xbox, Switch 2, Mac oder Handy? Nein – lokal nur RTX 50. Alle Fakten zu PSSR, viralen Videos, GeForce NOW und PC-Upgrade.";
const CHECKED = "2026-12-06";
const CHECKED_LABEL = "6. Dezember 2026";

const SOURCES = {
  nvidiaDlss: "https://www.nvidia.com/de-de/geforce/technologies/dlss/",
  nvidiaLaunch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  nvidiaNovember:
    "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  gfnReqs: "https://www.nvidia.com/de-de/geforce-now/system-reqs/",
  gfnFaq: "https://www.nvidia.com/de-de/geforce-now/faq/",
  nvidiaSwitch2: "https://blogs.nvidia.com/blog/nintendo-switch-2/",
  tbreakPssr: "https://tbreak.com/ps5-pro-pssr-upgrade-resident-evil-requiem/",
  muoPs5:
    "https://www.makeuseof.com/dlss-5-already-works-on-ps5-games-but-the-results-arent-very-impressive/",
  wccfSwitch2:
    "https://wccftech.com/nvidia-dlss-5-mario-kart-world-future-nintendo-switch-2-emulated/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/de/dlss-5-ps5",
    languages: {
      en: "https://www.dlss5.net/dlss-5-ps5",
      de: PAGE_URL,
      fr: "https://www.dlss5.net/fr/dlss-5-ps5",
      "x-default": "https://www.dlss5.net/dlss-5-ps5",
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

type DeviceRow = {
  device: string;
  gpu: string;
  local: string;
  badge: string;
  route: string;
};

const devices: DeviceRow[] = [
  {
    device: "PS5 & PS5 Pro",
    gpu: "AMD (Sony Custom RDNA)",
    local: "Kein DLSS (keine Version)",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    route:
      "Auf der Konsole selbst unmöglich. Die PC-Version eines unterstützten Spiels lässt sich nur über GeForce NOW auf einem anderen Gerät streamen.",
  },
  {
    device: "Xbox Series X|S",
    gpu: "AMD (Microsoft Custom RDNA 2)",
    local: "Kein DLSS (keine Version)",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    route:
      "Nicht nativ auf Xbox. Nutze GeForce NOW Ultimate auf PC, Mac, Smart-TV oder Smartphone mit der jeweiligen PC-Spielversion.",
  },
  {
    device: "Nintendo Switch 2",
    gpu: "NVIDIA Custom-Prozessor",
    local: "Nur DLSS-Upscaling, kein DLSS 5",
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    route:
      "Kein DLSS 5 Neural Rendering angekündigt. Entwickler nutzen das leichtere DLSS Super Resolution für höhere Bildschärfe.",
  },
  {
    device: "Mac (Apple Silicon)",
    gpu: "Apple GPU",
    local: "Kein lokales DLSS",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    route:
      "Offiziell per Cloud über die GeForce NOW Ultimate App für macOS auf europäischen RTX-5080-Servern.",
  },
  {
    device: "Android, iPhone & iPad",
    gpu: "Mobile SoC",
    local: "Kein DLSS, keine APK",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    route:
      "Offiziell nur per Streaming über die GeForce NOW App (Android) oder den Safari-Browser (iOS/iPadOS ab 15.4).",
  },
  {
    device: "Steam Deck, ROG Ally & Legion Go",
    gpu: "AMD RDNA APU",
    local: "Kein lokales DLSS",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    route:
      "GeForce NOW Ultimate App (unterstützte Handhelds streamen je nach Gerät bis 1440p/120 FPS).",
  },
  {
    device: "Smart-TV & Chromebook",
    gpu: "Diverse Chips",
    local: "Kein lokales DLSS",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    route:
      "GeForce NOW App auf kompatiblen Samsung- und LG-TVs, NVIDIA SHIELD TV oder ChromeOS.",
  },
  {
    device: "Windows-PC mit RTX 50 / RTX Spark",
    gpu: "NVIDIA GeForce RTX 50 / RTX Spark",
    local: "RTX 50: ja, in allen 8 Live-Spielen. RTX Spark: von NVIDIA für 4 bestätigt",
    badge: "border-green-500/30 bg-green-500/10 text-green-300",
    route:
      "Offiziellen Game-Ready-Treiber (621.24 WHQL oder neuer) installieren und Neural Rendering direkt im Spielmenü aktivieren.",
  },
];

const compareRows = [
  {
    feature: "Technik-Typ",
    dlss5: "3D-Guided Neural Rendering (KI-Neuberechnung von Licht, Schatten & Materialien)",
    pssr: "KI-Upscaling (PlayStation Spectral Super Resolution für höhere Auflösung & Schärfe)",
    switch2: "Klassisches DLSS-Upscaling (Super Resolution) für mobile NVIDIA-Hardware",
  },
  {
    feature: "Plattform",
    dlss5: "Windows-PC mit RTX 50 / RTX Spark sowie GeForce NOW Ultimate (RTX 5080)",
    pssr: "Sony PS5 Pro (AMD-Basis + Sony-KI-Beschleuniger)",
    switch2: "Nintendo Switch 2 (Custom NVIDIA SoC mit Tensor-Kernen)",
  },
  {
    feature: "Auswirkung auf FPS",
    dlss5: "Kostet spürbar GPU-Leistung; meist kombiniert mit Super Resolution & Frame Generation",
    pssr: "Steigert oder stabilisiert die Bildrate gegenüber nativer 4K-Auflösung",
    switch2: "Steigert die Effizienz und Bildschärfe bei begrenzter Leistungsaufnahme",
  },
  {
    feature: "DLSS 5 Neural Rendering?",
    dlss5: "Ja (live in 8 Spielen, z. B. NBA 2K27 und Hogwarts Legacy)",
    pssr: "Nein – andere Hardware-Architektur und eigenes Sony-Verfahren",
    switch2: "Nein – weder von Nintendo noch von NVIDIA angekündigt",
  },
];

const faqItems = [
  {
    question: "Hat die PS5 oder PS5 Pro DLSS 5?",
    answer:
      "Nein. Sowohl die Standard-PS5 als auch die PS5 Pro nutzen AMD-Grafikchips und können keine einzige DLSS-Version ausführen. Die PS5 Pro verwendet stattdessen Sonys eigenen KI-Upscaler PSSR, der 2026 zwar verbessert wurde, aber die Bildauflösung rekonstruiert und kein Neural-Rendering-Beleuchtungsmodell wie DLSS 5 ist.",
  },
  {
    question: "Kommt DLSS 5 per Update auf PS5 oder Xbox Series X|S?",
    answer:
      "Nein. Weder Sony noch Microsoft noch NVIDIA haben DLSS 5 für Konsolen angekündigt. DLSS setzt NVIDIA-RTX-Tensor-Kerne und Windows-PC-Treiber voraus; eine fehlende Hardware-Architektur lässt sich nicht per System-Update nachrüsten.",
  },
  {
    question: "Unterstützt die Nintendo Switch 2 DLSS 5?",
    answer:
      "Nein. Die Switch 2 besitzt zwar einen Custom-Prozessor von NVIDIA mit Tensor-Kernen und unterstützt laut NVIDIA klassisches DLSS-Upscaling. DLSS 5 Neural Rendering wurde für die Switch 2 jedoch nicht angekündigt – die viralen Mario-Clips liefen im Emulator auf einem Windows-PC mit RTX 5060 Ti.",
  },
  {
    question: "Was zeigen die viralen „DLSS 5 auf PS5“-Videos auf YouTube?",
    answer:
      "Sie zeigen PC-Ports oder emulierte Konsolenspiele (wie Bloodborne über ShadPS4) auf einem Windows-PC, bei denen Community-Mods wie OptiScaler einen DLSS-5-ähnlichen Effekt einspeisen. Auf einer echten PS5-Konsole laufen diese Demos nicht.",
  },
  {
    question: "Wie kann ich DLSS 5 auf Mac, Smartphone oder Steam Deck testen?",
    answer:
      "Lokal läuft DLSS 5 auf diesen Geräten nicht, aber du kannst unterstützte PC-Spiele wie NBA 2K27, Hogwarts Legacy und Where Winds Meet über GeForce NOW Ultimate streamen. Dabei rendert ein europäischer RTX-5080-Server von NVIDIA das Spiel inklusive Neural Rendering und schickt den Videostream an dein Gerät.",
  },
  {
    question: "Gibt es eine offizielle DLSS-5-APK für Android oder iOS?",
    answer:
      "Nein. NVIDIA bietet keine DLSS-5-APK an. Dateien mit diesem Namen stammen aus fremden Quellen und stellen ein Sicherheitsrisiko dar. Die einzige offizielle NVIDIA-App für DLSS-5-Spiele auf Mobilgeräten ist GeForce NOW.",
  },
];

export default function GermanDlss5Ps5Page() {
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
      datePublished: CHECKED,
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
        "DLSS 5 PS5",
        "PS5 Pro PSSR",
        "Nintendo Switch 2 DLSS",
        "Xbox Series X DLSS 5",
        "GeForce NOW Ultimate Deutschland",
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
          name: "DLSS 5 auf PS5, Switch 2 & Konsolen",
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
          <span>PS5, Switch 2 &amp; Konsolen</span>
        </nav>

        <nav aria-label="Sprache" className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span aria-current="page" className="font-medium text-foreground">
            Deutsch
          </span>
          <Link href="/dlss-5-ps5" hrefLang="en" lang="en" className="hover:text-foreground">
            English
          </Link>
          <Link href="/fr/dlss-5-ps5" hrefLang="fr" lang="fr" className="hover:text-foreground">
            Français
          </Link>
        </nav>

        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold text-blue-400">
            Geprüft am <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
          </p>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Läuft DLSS 5 auf PS5, PS5 Pro, Switch 2, Xbox, Mac oder Handy?
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Kurzantwort: Nein. Keine Spielkonsole, kein Mac und kein Smartphone führt DLSS 5 lokal
            aus. DLSS 5 Neural Rendering läuft nativ ausschließlich auf NVIDIA GeForce RTX 50 und
            RTX Spark in Windows-PC-Spielen. Trotzdem kannst du unterstützte DLSS-5-Titel auf fast
            jedem Bildschirm spielen – über Cloud-Streaming mit GeForce NOW Ultimate auf
            RTX-5080-Servern.
          </p>
        </header>

        <figure
          className="mb-10 rounded-xl border border-border bg-card/40 p-4 sm:p-5"
          aria-labelledby="wo-dlss5-caption"
        >
          <figcaption id="wo-dlss5-caption" className="mb-4">
            <span className="block text-lg font-bold">Wo DLSS 5 wirklich berechnet wird</span>
            <span className="block text-sm text-muted-foreground">
              Neural Rendering braucht immer eine RTX-50-GPU – entweder in deinem PC oder im NVIDIA-Rechenzentrum.
            </span>
          </figcaption>
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <div className="rounded-lg border border-green-500/40 bg-green-500/5 p-4">
              <p className="font-semibold text-foreground">Lokal: RTX 50 oder RTX Spark PC</p>
              <p className="mt-1 text-sm text-foreground/80">
                Spiel-Patch + Game-Ready-Treiber (ab 621.24 WHQL) + deine eigene GPU berechnen
                DLSS 5 direkt auf dem Schreibtisch.
              </p>
            </div>
            <div className="text-center text-sm font-semibold text-muted-foreground" aria-hidden="true">
              oder
            </div>
            <div className="rounded-lg border border-blue-400/40 bg-blue-400/5 p-4">
              <p className="font-semibold text-foreground">Cloud: GeForce NOW Ultimate (EU/DE)</p>
              <p className="mt-1 text-sm text-foreground/80">
                Ein RTX-5080-Server von NVIDIA rendert das Spiel und streamt das fertige Bild.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {["Mac", "Android", "iPhone / iPad", "Steam Deck", "Chromebook", "Smart-TV", "Älterer PC"].map(
                  (label) => (
                    <span key={label} className="rounded-full border border-border px-2.5 py-1">
                      {label}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
          <p className="mt-4 rounded-md border border-red-500/30 bg-red-500/5 p-3 text-sm text-foreground/85">
            <strong>Kein offizieller Weg:</strong> PS5, PS5 Pro, Xbox Series X|S und Nintendo Switch 2
            können DLSS 5 nicht lokal ausführen – kein Firmware-Update und kein Download ändert das.
          </p>
        </figure>

        <section id="geraete" className="mb-10 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-bold">Alle Geräte im direkten Überblick</h2>
          <div className="space-y-3">
            {devices.map((item) => (
              <div key={item.device} className="rounded-xl border border-border bg-card/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{item.device}</h3>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.badge}`}>
                    {item.local}
                  </span>
                </div>
                <dl className="mt-2.5 grid grid-cols-1 gap-y-1.5 text-sm sm:grid-cols-[9rem_1fr] sm:gap-x-3">
                  <dt className="text-muted-foreground">Grafikchip</dt>
                  <dd className="text-foreground/90">{item.gpu}</dd>
                  <dt className="text-muted-foreground">Praxis-Weg</dt>
                  <dd className="text-foreground/80">{item.route}</dd>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section id="ps5-pssr" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-foreground">
            PS5 und PS5 Pro: Warum kein DLSS 5 – und was PSSR stattdessen leistet
          </h2>
          <p>
            DLSS ist proprietäre NVIDIA-Software, die auf den Tensor-Kernen moderner GeForce-RTX-GPUs
            läuft. Da sowohl die PlayStation 5 als auch die PlayStation 5 Pro auf Custom-AMD-Grafik
            basieren, unterstützen sie keine einzige DLSS-Generation – weder DLSS 2 noch DLSS 4.5
            noch DLSS 5. Es handelt sich um eine feste Hardware-Grenze, nicht um eine fehlende Lizenz.
          </p>
          <p>
            Auf der PS5 Pro setzt Sony stattdessen auf einen eigenen KI-Upscaler:{" "}
            <strong>PlayStation Spectral Super Resolution (PSSR)</strong>. Eine überarbeitete
            PSSR-Version erschien im Februar 2026 mit <em>Resident Evil Requiem</em> aus Sonys
            Project-Amethyst-Zusammenarbeit mit AMD (auf Basis von AMD FSR 4), ergänzt um ein
            System-Update für bestehende PSSR-Spiele (
            <a
              href={SOURCES.tbreakPssr}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              tbreak-Bericht
            </a>
            ). Der entscheidende Unterschied: PSSR rekonstruiert eine schärfere Auflösung ähnlich wie
            DLSS Super Resolution. DLSS 5 Neural Rendering berechnet dagegen Beleuchtung, Haut,
            Haare und Materialdetails per KI neu – dafür gibt es auf Konsolen bislang kein Gegenstück.
          </p>
          <p>
            Auch wenn Spiele wie <em>NBA 2K27</em> oder <em>Hogwarts Legacy</em> für PS5 erscheinen,
            fehlt die Neural-Rendering-Option in der Konsolenfassung vollständig. Sie existiert
            ausschließlich in den PC-Versionen mit RTX-50-Hardware oder über GeForce NOW Ultimate.
            Alle acht Live-Titel stehen in unserer{" "}
            <Link href="/de/dlss-5-spiele" className="text-blue-400 hover:underline">
              deutschen DLSS-5-Spiele-Liste
            </Link>
            .
          </p>

          <div className="space-y-3 pt-2 md:hidden">
            {compareRows.map((row) => (
              <div key={row.feature} className="rounded-xl border border-border bg-card/40 p-4 text-sm">
                <p className="mb-2 font-semibold text-foreground">{row.feature}</p>
                <dl className="space-y-1.5">
                  <div>
                    <dt className="text-xs font-medium text-green-400">DLSS 5 (PC / Cloud)</dt>
                    <dd className="text-foreground/85">{row.dlss5}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-blue-400">PS5 Pro PSSR</dt>
                    <dd className="text-foreground/85">{row.pssr}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-orange-400">Switch 2 DLSS</dt>
                    <dd className="text-foreground/85">{row.switch2}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-xl border border-border pt-0 md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 text-foreground">
                <tr>
                  <th scope="col" className="p-3.5 font-semibold">Merkmal</th>
                  <th scope="col" className="p-3.5 font-semibold">DLSS 5 (PC / Cloud)</th>
                  <th scope="col" className="p-3.5 font-semibold">PS5 Pro (PSSR)</th>
                  <th scope="col" className="p-3.5 font-semibold">Nintendo Switch 2</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.feature} className="border-t border-border/70 align-top">
                    <th scope="row" className="p-3.5 font-medium text-foreground">{row.feature}</th>
                    <td className="p-3.5 text-foreground/85">{row.dlss5}</td>
                    <td className="p-3.5 text-foreground/85">{row.pssr}</td>
                    <td className="p-3.5 text-foreground/85">{row.switch2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="virale-videos" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-foreground">
            Was hinter den viralen „DLSS 5 auf PS5“- und Switch-2-Videos steckt
          </h2>
          <p>
            Wer auf YouTube oder TikTok nach „DLSS 5 PS5“ sucht, findet Clips von{" "}
            <em>Bloodborne</em> oder <em>Mario Kart World</em> mit dramatisch veränderter Beleuchtung.
            Keines dieser Videos wurde auf einer echten Konsole aufgezeichnet:
          </p>
          <ul className="list-disc space-y-3 pl-5">
            <li>
              <strong>PS5-Spiele am PC:</strong> Der Test von MakeUseOf (3. November 2026) nutzte
              einen inoffiziellen PC-Port von <em>Bloodborne</em> über den ShadPS4-Emulator und
              speiste den Effekt per Community-Mod OptiScaler auf einem Windows-PC ein. Das Fazit:
              starker Leistungsverlust und ein teils unnatürlich glattgebügelter Look (
              <a
                href={SOURCES.muoPs5}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                MakeUseOf-Test
              </a>
              ).
            </li>
            <li>
              <strong>Switch-2-Clips im Emulator:</strong> Das bekannte <em>Mario Kart World</em>-Video,
              über das Wccftech berichtete, lief in einem PC-Emulator auf einer RTX 5060 Ti mit
              Core i9-13900K – nicht auf einer Nintendo Switch 2 (
              <a
                href={SOURCES.wccfSwitch2}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Wccftech-Artikel
              </a>
              ).
            </li>
          </ul>
          <p>
            Solche Experimente greifen auf inoffizielle, unsignierte Dateien zurück und sind kein
            Beleg für kommenden Konsolen-Support. Risiken rund um Community-Wrapper, Fake-Downloads
            und Anti-Cheat erklären wir im{" "}
            <Link href="/dlss-5-mods" lang="en" className="text-blue-400 hover:underline">
              englischen Risiko-Guide zu DLSS-5-Mods
            </Link>
            .
          </p>
        </section>

        <section id="switch-2" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-foreground">
            Nintendo Switch 2: NVIDIA-Chip an Bord, aber kein DLSS 5
          </h2>
          <p>
            Die Nintendo Switch 2 ist die einzige aktuelle Konsole mit NVIDIA-Grafik. Laut dem{" "}
            <a
              href={SOURCES.nvidiaSwitch2}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              offiziellen NVIDIA-Blog zur Switch 2
            </a>{" "}
            kombiniert der Custom-Chip RT- und Tensor-Kerne, damit Entwickler DLSS-Upscaling für
            schärfere Bilder bei mobiler Leistungsaufnahme nutzen können. DLSS 5 Neural Rendering ist
            dagegen ein deutlich schwereres Echtzeit-KI-Modell, das NVIDIA bislang ausschließlich für
            Desktop- und Laptop-GPUs der RTX-50-Serie sowie RTX Spark freigegeben hat.
          </p>
        </section>

        <VideoEmbed
          id="79D8SVjB3HQ"
          title="DLSS 5 in NBA 2K27 | Inside the Dev Studio"
          channel="NVIDIA GeForce"
          locale="de"
          caption="NBA 2K27 erscheint für PS5 und PC – aber nur die PC-Fassung auf RTX 50 oder GeForce NOW Ultimate bietet das gezeigte Neural Rendering."
        />

        <section id="cloud-und-upgrade" className="mb-10 scroll-mt-24 space-y-4 leading-relaxed text-foreground/80">
          <h2 className="text-2xl font-bold text-foreground">
            DLSS 5 auf Mac, Handy, Steam Deck oder TV nutzen: So klappt es per Cloud
          </h2>
          <p>
            NVIDIA bestätigt DLSS 5 Neural Rendering für Mitglieder von{" "}
            <strong>GeForce NOW Ultimate</strong> auf von NVIDIA betriebenen RTX-5080-Servern (
            <a
              href={SOURCES.nvidiaLaunch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              NVIDIA Launch-Artikel
            </a>
            ) – inklusive <em>NBA 2K27</em>, <em>Hogwarts Legacy</em> und <em>Where Winds Meet</em> (
            <a
              href={SOURCES.nvidiaNovember}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              November-Update
            </a>
            ). In Deutschland, Österreich und der Schweiz betreibt NVIDIA eigene EU-Rechenzentren.
          </p>
          <ol className="list-decimal space-y-2.5 pl-5">
            <li>
              <strong>Ultimate-Tarif wählen:</strong> Nur GeForce NOW Ultimate nutzt RTX-5080-Server;
              Free und Performance reichen für DLSS 5 nicht aus (
              <a
                href={SOURCES.gfnFaq}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                GeForce NOW FAQ DE
              </a>
              ).
            </li>
            <li>
              <strong>PC-Version des Spiels besitzen:</strong> GeForce NOW streamt deine eigene Steam-
              oder Epic-Games-Bibliothek. Eine PS5- oder Xbox-Lizenz zählt nicht.
            </li>
            <li>
              <strong>Internetleitung prüfen:</strong> NVIDIA empfiehlt mindestens{" "}
              <strong>25 Mbit/s</strong> für 1080p60, <strong>45 Mbit/s</strong> für 4K120 sowie
              unter <strong>80 ms</strong> Latenz per LAN oder 5-GHz-WLAN (
              <a
                href={SOURCES.gfnReqs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Systemanforderungen DE
              </a>
              ).
            </li>
            <li>
              <strong>Im Spielmenü aktivieren:</strong> Der Schalter sitzt an derselben Stelle wie
              auf einem lokalen RTX-50-PC – alle Menüpfade findest du in unserem{" "}
              <Link href="/de/dlss-5-aktivieren" className="text-blue-400 hover:underline">
                Guide zu DLSS 5 Download &amp; Aktivierung
              </Link>
              .
            </li>
          </ol>

          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "unsupported" }}
            placement="de-ps5-guide"
            locale="de"
            heading="DLSS 5 ohne Konsole spielen: GeForce NOW Ultimate oder RTX-50-Hardware vergleichen"
            featuredLinks={[...rtx5060TiLinks, ...rtx5070LaptopLinks]}
          />

          <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-5">
            <p className="font-semibold text-foreground">
              Du besitzt zusätzlich einen PC oder Gaming-Laptop?
            </p>
            <p className="mt-1 text-sm text-foreground/80">
              Prüfe in Sekunden, ob deine vorhandene Grafikkarte DLSS 5, DLSS 4.5 oder Multi Frame
              Generation unterstützt.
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
        </section>

        <UpdateAlertForm
          locale="de"
          defaultTopics={["games", "rtx40"]}
          sourcePage="/de/dlss-5-ps5"
        />

        <section id="faq" className="mb-10 scroll-mt-24 space-y-5">
          <h2 className="text-2xl font-bold">Häufige Fragen zu DLSS 5 auf PS5 &amp; Konsolen</h2>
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
              Alle 4 bestätigten Live-Titel und die Liste angekündigter Updates.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-aktivieren"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 Download &amp; aktivieren</div>
            <p className="text-sm text-muted-foreground">
              Offizielle Game-Ready-Treiber, Menüs pro Spiel und Hilfe bei ausgegrauter Option.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-amd"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 auf AMD Radeon</div>
            <p className="text-sm text-muted-foreground">
              Warum Radeon kein DLSS 5 nutzt, FSR 4 vs. DLSS 5 und sichere Alternativen.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-release"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400 sm:col-span-2"
          >
            <div className="mb-1 font-semibold">DLSS 5 Release &amp; Zeitplan (2026)</div>
            <p className="text-sm text-muted-foreground">
              Alle offiziellen Starttermine pro Spiel und Grafikkarte sowie der RTX-40-Stand.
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
                NVIDIA: Offizielle DLSS-Technologie-Übersicht (DE)
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaLaunch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: DLSS 5 3D-Guided Neural Rendering &amp; GeForce NOW Ultimate
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaSwitch2}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA Blog: Custom-Prozessor &amp; DLSS-Upscaling der Nintendo Switch 2
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnReqs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA GeForce NOW Systemanforderungen (DE)
              </a>
            </li>
            <li>
              <a
                href={SOURCES.tbreakPssr}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                tbreak: PS5 Pro PSSR-Upgrade 2026 mit Resident Evil Requiem
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Autor: <Link href="/about" rel="author" className="text-blue-400 hover:underline">liuyan-wjy</Link>{" "}
            · Zuletzt geprüft am <time dateTime={CHECKED}>{CHECKED_LABEL}</time>. Unabhängiges
            Projekt ohne Verbindung zu NVIDIA, Sony, Microsoft oder Nintendo.
          </p>
        </section>
      </main>
    </>
  );
}
