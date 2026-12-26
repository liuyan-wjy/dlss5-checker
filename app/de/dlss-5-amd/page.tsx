import type { Metadata } from "next";
import Link from "next/link";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { getGpuRetailerLinks } from "@/lib/affiliates";
import { OG_IMAGE_DE } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/de/dlss-5-amd";
const TITLE = "DLSS 5 auf AMD: Radeon-Support, FSR 4, Cloud & Mod-Check";
const DESCRIPTION =
  "Läuft DLSS 5 auf AMD Radeon? Nein – lokal nur auf RTX 50. Alle Fakten zu FSR 4 & Redstone, GeForce NOW in Deutschland, Mod-Risiken und RTX-50-Wechsel.";
const CHECKED = "2026-12-05";
const CHECKED_LABEL = "5. Dezember 2026";

const SOURCES = {
  nvidiaDlss: "https://www.nvidia.com/de-de/geforce/technologies/dlss/",
  nvidiaLaunch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  amdRedstone: "https://gpuopen.com/learn/amd-fsr-redstone-developers-neural-rendering/",
  gfnFaq: "https://www.nvidia.com/de-de/geforce-now/faq/",
  gfnReqs: "https://www.nvidia.com/de-de/geforce-now/system-reqs/",
  gfnSept: "https://blogs.nvidia.com/blog/geforce-now-thursday-september-2026-games-list/",
  optiScaler: "https://github.com/optiscaler/OptiScaler",
  amdModProject: "https://github.com/TheAutomatic/dlss-5-amd-project",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/de/dlss-5-amd",
    languages: {
      en: "https://www.dlss5.net/dlss-5-amd",
      "pt-BR": "https://www.dlss5.net/pt/dlss-5-amd",
      de: PAGE_URL,
      "x-default": "https://www.dlss5.net/dlss-5-amd",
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

const accessRoutes = [
  {
    route: "Lokal auf AMD Radeon",
    status: "Nicht unterstützt",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    detail:
      "DLSS 5 Neural Rendering erfordert NVIDIA RTX-50- oder RTX-Spark-Hardware. Ein NVIDIA-Treiber lässt sich auf Radeon-Karten nicht nutzen.",
  },
  {
    route: "AMD Ryzen CPU + RTX 50 GPU",
    status: "Volle Unterstützung",
    badge: "border-green-500/30 bg-green-500/10 text-green-300",
    detail:
      "Entscheidend ist allein die Grafikkarte. Ein System mit Ryzen-Prozessor und GeForce RTX 50 unterstützt alle acht Live-Spiele ohne Einschränkung.",
  },
  {
    route: "GeForce NOW Ultimate (EU/DE)",
    status: "Offiziell per Cloud",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    detail:
      "NVIDIA rendert das Spiel auf europäischen RTX-5080-Servern; deine Radeon-Karte gibt lediglich den Videostream aus.",
  },
  {
    route: "Community-Mods (OptiScaler / Wrapper)",
    status: "Experimentell & riskant",
    badge: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
    detail:
      "Inoffizielle Projekte ohne Freigabe von NVIDIA oder Publishern. Gefahr von Abstürzen, Artefakten, Fake-Installern und Anti-Cheat-Sperren.",
  },
];

const compareRows = [
  {
    aspect: "Was wird verändert?",
    dlss5: "KI-gestützte Neuberechnung von Beleuchtung, Schatten und Materialien (Neural Rendering)",
    fsr: "Höhere Auflösung (Upscaling), mehr Bilder pro Sekunde (Frame Generation) und saubereres Raytracing (Ray Regeneration)",
  },
  {
    aspect: "Offizielle Hardware",
    dlss5: "GeForce RTX 50 (Desktop & Laptop) und RTX Spark; RTX 40 geplant ohne Termin",
    fsr: "ML-Funktionen (FSR 4 / Redstone) auf Radeon RX 9000; klassisches FSR auf fast allen modernen GPUs",
  },
  {
    aspect: "Auswirkung auf FPS",
    dlss5: "Kostet spürbar Rechenzeit; NVIDIA kombiniert es mit Super Resolution und Multi Frame Generation",
    fsr: "Upscaling und Frame Generation steigern die Bildrate deutlich",
  },
  {
    aspect: "Aktivierung",
    dlss5: "Direkt im Grafikmenü der acht unterstützten Spiele (kein globaler Schalter)",
    fsr: "Im Spielmenü oder per Treiber-Option (z. B. AFMF in AMD Software: Adrenalin Edition)",
  },
  {
    aspect: "Verfügbare Spiele",
    dlss5: "Aktuell 8 Live-Spiele, darunter NBA 2K27, Hogwarts Legacy, War Thunder und Where Winds Meet",
    fsr: "Hunderte Spiele mit FSR 2/3, wachsende Auswahl mit FSR 4 / Redstone",
  },
];

const radeonTiers = [
  {
    series: "Radeon RX 9000 (RDNA 4: RX 9070 XT, RX 9070, RX 9060 XT)",
    recommendation:
      "Nutze in unterstützten Spielen FSR 4 (ML-Upscaling) und die Funktionen aus AMDs FSR-Redstone-Paket inklusive Ray Regeneration. Das ist derzeit AMDs nächstes Gegenstück zu DLSS Super Resolution, Frame Generation und Ray Reconstruction.",
  },
  {
    series: "Radeon RX 7000 (RDNA 3: RX 7900 XTX, RX 7800 XT, RX 7700 XT, RX 7600)",
    recommendation:
      "Aktiviere im Spielmenü die neueste dort eingebaute FSR-Version (FSR 3 / 3.1 Upscaling und Frame Generation). AMDs neuere ML-Redstone-Funktionen zielen primär auf RDNA 4 (RX 9000).",
  },
  {
    series: "Radeon RX 6000 & älter (RX 6800 XT, RX 6700 XT, RX 6600)",
    recommendation:
      "Verwende FSR-Upscaling im Spiel und bei Bedarf AMD Fluid Motion Frames (AFMF) über die Adrenalin-Software für Titel ohne eingebaute Frame Generation.",
  },
];

const faqs = [
  {
    question: "Funktioniert DLSS 5 auf AMD Radeon Grafikkarten?",
    answer:
      "Nein. NVIDIA DLSS 5 Neural Rendering läuft lokal offiziell ausschließlich auf GeForce RTX 50 (Desktop und Laptop) sowie RTX-Spark-Notebooks. Keine AMD-Radeon-Grafikkarte wird lokal unterstützt, und ein NVIDIA-Treiber lässt sich nicht als Workaround nutzen.",
  },
  {
    question: "Gibt es einen offiziellen „DLSS 5 AMD Download“?",
    answer:
      "Nein. NVIDIA veröffentlicht keinen DLSS-5-Download für AMD. Websites, die einen universellen „DLSS 5 AMD Installer“ oder ein Paket für alle Grafikkarten anbieten, verlinken entweder auf ungetestete Community-Mods oder auf unseriöse Imitate mit Malware-Risiko.",
  },
  {
    question: "Was ist AMDs Alternative zu DLSS 5?",
    answer:
      "AMD hat bisher kein angekündigtes 1:1-Gegenstück zu DLSS 5 Neural Rendering. AMDs aktuelles ML-Paket heißt FSR Redstone für Radeon RX 9000 und deckt FSR-4-Upscaling, Frame Generation sowie Ray Regeneration ab – damit konkurriert es direkt mit DLSS 4.5, nicht mit dem Neural-Rendering-Layer von DLSS 5.",
  },
  {
    question: "Kann ich DLSS 5 mit einem AMD Ryzen Prozessor nutzen?",
    answer:
      "Ja, problemlos. DLSS 5 hängt ausschließlich von der Grafikkarte ab. Ein PC mit AMD Ryzen CPU und NVIDIA GeForce RTX 50 unterstützt DLSS 5 in exakt denselben Spielen wie ein Intel-System.",
  },
  {
    question: "Wie können AMD-Nutzer in Deutschland DLSS 5 offiziell ausprobieren?",
    answer:
      "Über GeForce NOW Ultimate. Da Deutschland, Österreich und die Schweiz zu den von NVIDIA direkt betriebenen europäischen Regionen zählen, rendern dort RTX-5080-Server das Spiel in der Cloud – deine Radeon-GPU zeigt nur den Stream an. Du brauchst weiterhin eine eigene Spiellizenz (z. B. bei Steam) und laut NVIDIA mindestens 25 Mbit/s für 1080p60 bzw. 45 Mbit/s für 4K120.",
  },
  {
    question: "Sind Community-Mods wie DLSS-NR-on-AMD oder OptiScaler sicher?",
    answer:
      "Sie sind rein experimentell und bergen reale Risiken: Instabilität, Bildfehler, falsche Download-Mirrors und vor allem mögliche Anti-Cheat-Sperren in Online-Spielen wie War Thunder oder Where Winds Meet. Wir testen diese Mods nicht und bieten keine Downloads dafür an.",
  },
];

export default function GermanAmdPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        {
          "@type": "ListItem",
          position: 2,
          name: "DLSS-5-Grafikkarten",
          item: "https://www.dlss5.net/de/dlss-5-grafikkarten",
        },
        { "@type": "ListItem", position: 3, name: "DLSS 5 auf AMD", item: PAGE_URL },
      ],
    },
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
      image: `https://www.dlss5.net${OG_IMAGE_DE.url}`,
      datePublished: CHECKED,
      dateModified: CHECKED,
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: {
        "@type": "Organization",
        name: "DLSS 5 Checker",
        url: "https://www.dlss5.net",
      },
      about: [
        "DLSS 5 AMD",
        "DLSS 5 auf AMD Radeon",
        "DLSS 5 vs FSR 4",
        "AMD FSR Redstone",
        "GeForce NOW Ultimate Deutschland",
      ],
    },
  ];

  const deUpgradeFeatured = [
    getGpuRetailerLinks({ id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" }, "de")[0],
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
        <nav
          aria-label="Sprache"
          className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground"
        >
          <span aria-current="page" className="font-medium text-foreground">
            Deutsch
          </span>
          <Link href="/dlss-5-amd" hrefLang="en" lang="en" className="hover:text-foreground">
            English
          </Link>
          <Link href="/pt/dlss-5-amd" hrefLang="pt-BR" lang="pt-BR" className="hover:text-foreground">
            Português
          </Link>
        </nav>

        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <Link href="/de/dlss-5-grafikkarten" className="hover:text-foreground">
            DLSS-5-Grafikkarten
          </Link>
          <span className="mx-2">/</span>
          <span>DLSS 5 auf AMD</span>
        </nav>

        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-blue-400">
            Geprüft am <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
          </p>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            DLSS 5 auf AMD Grafikkarten: Offizieller Support, FSR 4 &amp; Alternativen
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            <strong className="text-foreground">
              Nein – keine AMD-Radeon-Grafikkarte unterstützt NVIDIA DLSS 5 Neural Rendering
              offiziell lokal.
            </strong>{" "}
            Lokal läuft DLSS 5 derzeit ausschließlich auf GeForce RTX 50 und RTX-Spark-Notebooks;
            als Radeon-Nutzer hast du heute zwei saubere Wege: im Alltag AMDs eigenes{" "}
            <strong className="text-foreground">FSR 4 / Redstone</strong> einschalten oder die
            Live-Spiele ohne Hardware-Tausch über{" "}
            <strong className="text-foreground">GeForce NOW Ultimate</strong> in Europa streamen.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Wichtige Unterscheidung: Ein{" "}
            <strong className="text-foreground">AMD Ryzen Prozessor</strong> ist kein Hindernis –
            kombiniert mit einer GeForce RTX 50 läuft DLSS 5 völlig normal.
          </p>
        </header>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">
            Vier Fälle bei „DLSS 5 auf AMD“ im Überblick
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] text-left text-sm">
              <caption className="sr-only">
                Übersicht zu lokalem Support, Ryzen-CPUs, GeForce NOW und Community-Mods für AMD
              </caption>
              <thead className="bg-muted/40">
                <tr>
                  <th scope="col" className="p-3.5 font-semibold">
                    Szenario
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    Was das konkret bedeutet
                  </th>
                </tr>
              </thead>
              <tbody>
                {accessRoutes.map((row) => (
                  <tr key={row.route} className="border-t border-border/70 align-top">
                    <th scope="row" className="p-3.5 font-medium whitespace-nowrap">
                      {row.route}
                    </th>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs ${row.badge}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-foreground/85">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <figure
            className="rounded-xl border border-border bg-card/40 p-4 sm:p-5"
            aria-labelledby="de-amd-matrix-caption"
          >
            <figcaption id="de-amd-matrix-caption" className="mb-4">
              <span className="block text-base font-bold text-foreground">
                Funktionsvergleich: Was deine Radeon kann – und was exklusiv bei DLSS 5 liegt
              </span>
              <span className="block text-xs text-muted-foreground">
                Offizielle Features nach GPU-Klasse (Stand Dezember 2026).
              </span>
            </figcaption>
            <div
              role="img"
              aria-label="Funktionsvergleich zwischen NVIDIA RTX 50 mit DLSS 5, AMD Radeon RX 9000 mit FSR 4 und Redstone sowie älteren Radeon RX 7000 und RX 6000 Grafikkarten."
              className="overflow-x-auto"
            >
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                <thead className="border-b border-border text-muted-foreground">
                  <tr>
                    <th scope="col" className="py-2 pr-3 font-semibold">
                      Funktion
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      RTX 50 (DLSS 5)
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Radeon RX 9000
                    </th>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Radeon RX 7000 / 6000
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <th scope="row" className="py-2.5 pr-3 font-medium">
                      KI-Upscaling
                    </th>
                    <td className="px-3 py-2.5 text-green-300">DLSS Super Resolution</td>
                    <td className="px-3 py-2.5 text-green-300">FSR 4 (ML)</td>
                    <td className="px-3 py-2.5 text-foreground/80">FSR 2 / 3 (ohne ML)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2.5 pr-3 font-medium">
                      Frame Generation
                    </th>
                    <td className="px-3 py-2.5 text-green-300">Multi Frame Gen (bis 6X)</td>
                    <td className="px-3 py-2.5 text-green-300">FSR Frame Gen / Redstone</td>
                    <td className="px-3 py-2.5 text-foreground/80">FSR 3 FG / AFMF</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2.5 pr-3 font-medium">
                      Raytracing-Denoising
                    </th>
                    <td className="px-3 py-2.5 text-green-300">DLSS Ray Reconstruction</td>
                    <td className="px-3 py-2.5 text-green-300">FSR Ray Regeneration</td>
                    <td className="px-3 py-2.5 text-muted-foreground">Spiel-eigener Denoiser</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2.5 pr-3 font-medium">
                      3D-Guided Neural Rendering
                    </th>
                    <td className="px-3 py-2.5 text-green-300">DLSS 5 (Live in 8 Spielen)</td>
                    <td className="px-3 py-2.5 text-red-300">Kein offizielles Gegenstück</td>
                    <td className="px-3 py-2.5 text-red-300">Nicht verfügbar</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </figure>

          <UpgradeOptionsCard
            gpu={{ id: "amd-rx-7800-xt", name: "AMD Radeon RX", dlss5_support: "none" }}
            placement="de-amd-guide"
            locale="de"
            heading="DLSS 5 auf einem AMD-PC testen: GeForce NOW Ultimate oder RTX-50-Wechsel"
            featuredLinks={deUpgradeFeatured}
          />
        </section>

        <section className="mb-10 space-y-4 leading-relaxed text-foreground/85">
          <h2 className="text-2xl font-bold text-foreground">
            Welche Einstellungen sich auf deiner Radeon stattdessen lohnen
          </h2>
          <p className="text-sm text-muted-foreground">
            Du musst für gute Bildqualität und hohe FPS nicht auf DLSS 5 wechseln. Je nach
            Radeon-Generation sind das aktuell die sinnvollsten offiziellen Funktionen:
          </p>
          <div className="space-y-3">
            {radeonTiers.map((tier) => (
              <div key={tier.series} className="rounded-lg border border-border p-4">
                <h3 className="font-semibold text-foreground">{tier.series}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                  {tier.recommendation}
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Spielst du auf PS5, Xbox Series X oder einem Handheld mit AMD-Chip? Auch dort gibt es
            kein lokales DLSS 5 – mehr dazu im{" "}
            <Link href="/dlss-5-ps5" lang="en" className="text-blue-400 hover:underline">
              Konsolen- und Handheld-Guide (Englisch)
            </Link>
            .
          </p>
        </section>

        <section className="mb-10 space-y-4 leading-relaxed text-foreground/85">
          <h2 className="text-2xl font-bold text-foreground">
            DLSS 5 vs. AMD FSR 4 &amp; FSR Redstone: Warum beides verschiedene Aufgaben löst
          </h2>
          <p>
            In Foren wird häufig „DLSS 5 vs. FSR 4“ verglichen, als wären es zwei klassische
            Upscaler. Tatsächlich antwortet AMDs{" "}
            <a
              href={SOURCES.amdRedstone}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              FSR-Redstone-Paket
            </a>{" "}
            (FSR 4 Upscaling, Frame Generation und Ray Regeneration auf RDNA 4) vor allem auf{" "}
            <strong className="text-foreground">DLSS 4.5</strong>. DLSS 5 Neural Rendering geht
            einen Schritt weiter und verändert Beleuchtung und Oberflächen per KI-Modell – dafür
            hat AMD bisher keine offiziell angekündigte Entsprechung (Gerüchte zu „Neural Lighting“
            sind bislang unbestätigt).
          </p>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] text-left text-sm">
              <caption className="sr-only">
                Direktvergleich zwischen NVIDIA DLSS 5 und AMD FSR 4 / Redstone
              </caption>
              <thead className="bg-muted/40">
                <tr>
                  <th scope="col" className="p-3.5 font-semibold">
                    Kriterium
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    NVIDIA DLSS 5
                  </th>
                  <th scope="col" className="p-3.5 font-semibold">
                    AMD FSR 4 / Redstone
                  </th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.aspect} className="border-t border-border/70 align-top">
                    <th scope="row" className="p-3.5 font-medium whitespace-nowrap">
                      {row.aspect}
                    </th>
                    <td className="p-3.5 text-foreground/85">{row.dlss5}</td>
                    <td className="p-3.5 text-foreground/85">{row.fsr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10 space-y-4 leading-relaxed text-foreground/85">
          <h2 className="text-2xl font-bold text-foreground">
            GeForce NOW Ultimate in Deutschland, Österreich &amp; der Schweiz
          </h2>
          <p>
            Vorteil im DACH-Raum: Deutschland, Österreich und die Schweiz werden laut{" "}
            <a
              href={SOURCES.gfnFaq}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              offizieller GeForce-NOW-FAQ
            </a>{" "}
            direkt von NVIDIA betrieben (nicht über Drittanbieter-Partner). Dadurch sind dort
            offizielle RTX-5080-Ultimate-Server verfügbar, auf denen NVIDIA DLSS 5 Neural Rendering
            etwa für NBA 2K27 und Hogwarts Legacy freigeschaltet hat.
          </p>
          <ol className="list-decimal space-y-2.5 pl-6 text-sm">
            <li>
              <strong className="text-foreground">Tarif prüfen:</strong> Erforderlich ist der
              Ultimate-Tarif mit Zuweisung eines RTX-5080-Servers (Priority/Performance-Rigs reichen
              nicht).
            </li>
            <li>
              <strong className="text-foreground">Eigene Spiellizenz nötig:</strong> Das Spiel muss
              in deinem verknüpften Store-Konto (z. B. Steam oder Epic) vorhanden sein; das Cloud-Abo
              enthält das Spiel nicht automatisch.
            </li>
            <li>
              <strong className="text-foreground">Leitung prüfen:</strong> Laut{" "}
              <a
                href={SOURCES.gfnReqs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA-Systemanforderungen
              </a>{" "}
              mindestens 25 Mbit/s für 1080p60 bzw. 45 Mbit/s für 4K120 sowie unter 80 ms Latenz zum
              Rechenzentrum (ideal per LAN-Kabel).
            </li>
            <li>
              <strong className="text-foreground">Im Spiel einschalten:</strong> Wie das Menü in
              NBA 2K27, Hogwarts Legacy, War Thunder und Where Winds Meet heißt, zeigt unsere{" "}
              <Link href="/de/dlss-5-aktivieren" className="text-blue-400 hover:underline">
                deutsche Einrichtungs-Anleitung
              </Link>
              .
            </li>
          </ol>
        </section>

        <section className="mb-10 space-y-4 rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-5 leading-relaxed text-foreground/85">
          <h2 className="text-xl font-bold text-foreground">
            Vorsicht bei „DLSS 5 AMD Download“ und Community-Mods
          </h2>
          <p className="text-sm">
            Auf GitHub existieren experimentelle Projekte wie{" "}
            <a
              href={SOURCES.amdModProject}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              dlss-5-amd-project
            </a>{" "}
            oder angepasste{" "}
            <a
              href={SOURCES.optiScaler}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              OptiScaler
            </a>
            -Pfade, mit denen Bastler Neural-Rendering-Bibliotheken auf neueren Radeon-Karten testen.
            Das sind jedoch keine offiziellen Freigaben von NVIDIA oder den Spielestudios – wir
            haben diese Mods nicht selbst getestet und können weder Bildqualität noch Stabilität
            zusichern.
          </p>
          <p className="text-sm">
            Besonders wichtig: Lade niemals angebliche „DLSS 5 für alle Grafikkarten“-Installer von
            fremden Download-Portalen (oft gebündelt mit Adware oder Malware) und nutze manipulierte
            DLL-Dateien niemals in Online-Spielen mit Anti-Cheat (z. B. War Thunder oder Where Winds
            Meet). Mehr Details zu typischen Risiken stehen im{" "}
            <Link href="/dlss-5-mods" lang="en" className="text-blue-400 hover:underline">
              DLSS-5-Mod-Risikoguide (Englisch)
            </Link>
            .
          </p>
        </section>

        <section className="mb-10 rounded-xl border border-blue-500/30 bg-blue-500/5 p-5 sm:p-6">
          <h2 className="mb-2 text-xl font-bold">
            Exaktes Grafikkarten-Modell in Sekunden prüfen
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-foreground/80">
            Unsicher, welche Features deine aktuelle Radeon oder eine geplante RTX 5060, 5060 Ti
            oder 5070 genau unterstützt? Vergleiche alle Modelle direkt in unserer deutschen
            Grafikkarten-Übersicht oder im interaktiven Checker auf der Startseite.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/de/dlss-5-grafikkarten"
              className="inline-flex min-h-11 items-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Deutsche DLSS-5-Grafikkarten-Liste →
            </Link>
            <Link
              href="/"
              lang="en"
              className="inline-flex min-h-11 items-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-blue-400 hover:text-blue-400"
            >
              Interaktiven GPU-Checker öffnen →
            </Link>
          </div>
        </section>

        <UpdateAlertForm
          locale="de"
          defaultTopics={["games", "rtx40"]}
          sourcePage="/de/dlss-5-amd"
        />

        <section className="mb-10 space-y-5">
          <h2 className="text-2xl font-bold">Häufige Fragen zu DLSS 5 auf AMD</h2>
          {faqs.map((item) => (
            <div key={item.question}>
              <h3 className="mb-1 font-semibold">{item.question}</h3>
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
              RTX 50, RTX 40, RTX 30, GTX, AMD und Intel komplett im Überblick.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-spiele"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS-5-Spiele-Liste (2026)</div>
            <p className="text-sm text-muted-foreground">
              Alle 8 spielbaren Live-Titel und die Liste angekündigter Patches.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-aktivieren"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 herunterladen &amp; aktivieren</div>
            <p className="text-sm text-muted-foreground">
              Game-Ready-Treiber 621.24, Menüs im Spiel und Fehlerbehebung.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-ps5"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 auf PS5, Switch 2 &amp; Xbox</div>
            <p className="text-sm text-muted-foreground">
              PS5 Pro PSSR vs. DLSS 5, virale Videos und GeForce NOW auf Konsole &amp; Mac.
            </p>
          </Link>
          <Link
            href="/de/dlss-5-release"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">DLSS 5 Release &amp; Zeitplan (2026)</div>
            <p className="text-sm text-muted-foreground">
              Offizieller Starttermin, alle 8 Live-Spiele und aktueller Stand zur RTX-40-Serie.
            </p>
          </Link>
          <Link
            href="/dlss-5-rtx-50-series"
            lang="en"
            className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400"
          >
            <div className="mb-1 font-semibold">RTX 50 Kauf- &amp; VRAM-Guide (EN)</div>
            <p className="text-sm text-muted-foreground">
              RTX 5060, 5060 Ti (8/16 GB), 5070, 5080 und 5090 für DLSS 5 verglichen.
            </p>
          </Link>
        </section>

        <section className="text-sm leading-relaxed text-muted-foreground">
          <h2 className="mb-3 text-xl font-bold text-foreground">Offizielle Quellen &amp; Grenzen</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <a
                href={SOURCES.nvidiaDlss}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: Offizielle DLSS-Technologie- &amp; Hardware-Übersicht (DE)
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaLaunch}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA: DLSS 5 3D-Guided Neural Rendering Ankündigung
              </a>
            </li>
            <li>
              <a
                href={SOURCES.amdRedstone}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                AMD GPUOpen: FSR Redstone &amp; Neural-Rendering-Dokumentation
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnSept}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA Blog: GeForce NOW Ultimate RTX 5080 &amp; DLSS 5
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Autor: liuyan-wjy · Zuletzt geprüft am {CHECKED_LABEL}. Kompatibilitätsangaben stützen
            sich ausschließlich auf offizielle NVIDIA- und AMD-Quellen; wir veröffentlichen keine
            eigenen Benchmarks für Community-Mods.
          </p>
        </section>
      </main>
    </>
  );
}
