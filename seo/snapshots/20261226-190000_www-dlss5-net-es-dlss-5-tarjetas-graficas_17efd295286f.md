---
snapshot_created_at: 2026-12-26T19:00:00
page_url: https://www.dlss5.net/es/dlss-5-tarjetas-graficas
source_file: app/es/dlss-5-tarjetas-graficas/page.tsx
sha256_prefix: 17efd295286f
reason: Body facts updated from four to eight live DLSS 5 games; title, description and H1 unchanged
---

import type { Metadata } from "next";
import Link from "next/link";
import { ALL_GPUS, type DlssSupport, type GPU } from "@/lib/gpu-search";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import { OG_IMAGE_ES } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/es/dlss-5-tarjetas-graficas";
const TITLE = "DLSS 5: ¿qué tarjetas gráficas son compatibles? [2026]";
const DESCRIPTION =
  "Tarjetas compatibles con DLSS 5: RTX 50 y RTX Spark confirmadas, RTX 40 prevista sin fecha, RTX 30/20 sin soporte. Juegos, driver y fuentes NVIDIA.";
const CHECKED = "2026-11-28";
const CHECKED_LABEL = "28 de noviembre de 2026";

const SOURCES = {
  nvidiaEs: "https://www.nvidia.com/es-es/geforce/technologies/dlss/",
  launch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  october: "https://www.nvidia.com/en-us/geforce/news/dlss-5-faster-ai-model-hogwarts-legacy-rtx-spark-laptops/",
  november: "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  driver62124: "https://www.nvidia.com/en-us/geforce/news/warhammer-40000-dawn-of-war-4-geforce-rtx-spark-game-ready-driver/",
  rtx40Faq: "https://www.nvidia.com/en-us/geforce/forums/nvidia-app/129/583738/dlss-5-faq-932026/",
  gfnReqs: "https://www.nvidia.com/en-us/geforce-now/system-reqs/",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/es/dlss-5-tarjetas-graficas",
    languages: {
      en: "https://www.dlss5.net/dlss-5-supported-cards",
      "pt-BR": "https://www.dlss5.net/pt/dlss-5-quais-placas",
      de: "https://www.dlss5.net/de/dlss-5-grafikkarten",
      ko: "https://www.dlss5.net/ko/dlss-5-supported-cards",
      fr: "https://www.dlss5.net/fr/dlss-5-cartes-compatibles",
      es: PAGE_URL,
      "x-default": "https://www.dlss5.net/dlss-5-supported-cards",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: PAGE_URL,
    locale: "es_ES",
    images: [OG_IMAGE_ES],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_ES.url],
  },
};

const STATUS_COPY: Record<
  DlssSupport,
  { short: string; verdict: string; title: string; note: string; dot: string; box: string; text: string }
> = {
  confirmed: {
    short: "RTX 50 y RTX Spark",
    verdict: "Compatible ya",
    title: "GeForce RTX 50 y RTX Spark: DLSS 5 disponible",
    note: "Todas las RTX 50 de escritorio y de portátil (de la RTX 5050 a la RTX 5090) y los portátiles RTX Spark admiten el renderizado neuronal de DLSS 5, además de DLSS 4.5 (Super Resolution, Ray Reconstruction y Multi Frame Generation hasta 6X).",
    dot: "bg-green-400",
    box: "border-green-500/30 bg-green-500/5",
    text: "text-green-400",
  },
  planned: {
    short: "RTX 40",
    verdict: "Prevista, sin fecha",
    title: "GeForce RTX 40: prevista por NVIDIA, todavía no disponible",
    note: "NVIDIA dice que llevará DLSS 5 a las RTX 40 después de optimizarlo en las RTX 50, pero no ha dado fecha. Mientras tanto tu tarjeta sigue teniendo Super Resolution, DLAA, Ray Reconstruction y Frame Generation (2X).",
    dot: "bg-yellow-400",
    box: "border-yellow-500/30 bg-yellow-500/5",
    text: "text-yellow-400",
  },
  unsupported: {
    short: "RTX 30 y RTX 20",
    verdict: "Sin DLSS 5 oficial",
    title: "GeForce RTX 30 y RTX 20: sin soporte oficial de DLSS 5",
    note: "NVIDIA no ha anunciado DLSS 5 para las RTX 30 ni las RTX 20. Siguen usando DLSS Super Resolution (incluido el modelo de DLSS 4.5), DLAA y Ray Reconstruction en los juegos compatibles.",
    dot: "bg-orange-400",
    box: "border-orange-500/30 bg-orange-500/5",
    text: "text-orange-400",
  },
  none: {
    short: "GTX, AMD e Intel",
    verdict: "Sin DLSS en local",
    title: "GTX, AMD Radeon e Intel Arc: sin DLSS en local",
    note: "DLSS necesita una tarjeta NVIDIA RTX. Si tienes una AMD, usa FSR en las opciones del juego; con Intel Arc tienes XeSS.",
    dot: "bg-red-400",
    box: "border-red-500/30 bg-red-500/5",
    text: "text-red-400",
  },
};

const STATUS_ORDER = ["confirmed", "planned", "unsupported", "none"] as const;

const popularCards: { name: string; status: DlssSupport; text: string }[] = [
  {
    name: "RTX 5060, RTX 5060 Ti y RTX 5070",
    status: "confirmed",
    text: "Compatibles con DLSS 5 en local, tanto en escritorio como en portátil. El renderizado neuronal cuesta bastante rendimiento, así que combínalo con DLSS Super Resolution (Calidad o Equilibrado) o con Multi Frame Generation a 1440p o 4K.",
  },
  {
    name: "RTX 4060, RTX 4070, 4070 SUPER y 4090",
    status: "planned",
    text: "Todavía en espera. El modelo más ligero de octubre de 2026 de momento solo llegó a RTX 50, portátiles RTX Spark y GeForce NOW Ultimate. Actualizar el driver no activa DLSS 5 en una RTX 40.",
  },
  {
    name: "RTX 3060, RTX 3070, RTX 3080 y RTX 3090",
    status: "unsupported",
    text: "Sin soporte oficial, aunque tengan 12 GB o 24 GB de VRAM. NVIDIA no ha dado ningún plan para Ampere. Lo que sí puedes aprovechar es DLSS 4.5 Super Resolution y Ray Reconstruction en los juegos compatibles.",
  },
  {
    name: "AMD Radeon RX, Intel Arc y GTX",
    status: "none",
    text: "No hay soporte en local. Desconfía de las páginas que ofrecen «descargar DLSS 5 para AMD»: la única forma oficial de probar DLSS 5 sin una RTX 50 es GeForce NOW Ultimate en la nube.",
  },
];

const faqs = [
  {
    question: "¿Qué tarjetas gráficas son compatibles con DLSS 5?",
    answer:
      "A 28 de noviembre de 2026, solo las GeForce RTX 50 (escritorio y portátil, de la RTX 5050 a la RTX 5090) y los portátiles RTX Spark admiten DLSS 5 en local, en los cuatro juegos disponibles.",
  },
  {
    question: "¿Llegará DLSS 5 a las RTX 40?",
    answer:
      "NVIDIA dice que sí, después de optimizarlo en las RTX 50, pero todavía no hay fecha oficial. Ninguno de los cuatro juegos con DLSS 5 incluye por ahora a las RTX 40.",
  },
  {
    question: "¿Mi RTX 3060 o RTX 3080 puede usar DLSS 5?",
    answer:
      "No de forma oficial. Las RTX 30 y RTX 20 no están en los planes de DLSS 5. Sí mantienen DLSS Super Resolution, DLAA y Ray Reconstruction, y puedes probar los juegos con DLSS 5 a través de GeForce NOW Ultimate.",
  },
  {
    question: "¿Qué diferencia hay entre DLSS 5 y DLSS 4.5?",
    answer:
      "DLSS 4.5 agrupa el reescalado Super Resolution, Ray Reconstruction y Dynamic Multi Frame Generation 6X, que buscan más fluidez. DLSS 5 añade algo distinto: el renderizado neuronal guiado en 3D (3D-Guided Neural Rendering), que mejora la iluminación y los materiales a cambio de algo de rendimiento.",
  },
  {
    question: "¿Qué juegos tienen DLSS 5 en noviembre de 2026?",
    answer:
      "Cuatro juegos de PC: NBA 2K27 (desde el 3 de septiembre), Hogwarts Legacy (desde el 5 de noviembre), War Thunder (desde el 12 de noviembre) y Where Winds Meet (desde el 23 y 24 de noviembre, con el driver 621.24 WHQL). El resto de títulos que ha nombrado NVIDIA siguen anunciados, sin parche disponible.",
  },
  {
    question: "¿Hay un instalador o un mod oficial para activar DLSS 5 en cualquier juego?",
    answer:
      "No. No existe ningún instalador oficial universal: necesitas un driver Game Ready reciente y un juego con su actualización oficial. Las herramientas de la comunidad (Swapper, Manager o packs «DLSS 5 for all») usan archivos sin firmar y pueden traer malware o baneos del antitrampas en juegos online.",
  },
];

function formatMemory(vram: string): string {
  if (vram.toLowerCase().includes("shared")) return "Memoria compartida con la CPU";
  return vram.replace(/\bor\b/gi, "o");
}

function formatFeatures(gpu: GPU): string {
  if (gpu.current_dlss_features.includes("dynamic_mfg_6x")) {
    return "DLSS 4.5 Dynamic MFG 6X, Multi Frame Generation, Super Resolution, Ray Reconstruction";
  }
  if (gpu.current_dlss_features.includes("frame_generation")) {
    return "Frame Generation (2X), Super Resolution, Ray Reconstruction, DLAA";
  }
  if (gpu.current_dlss_features.includes("ray_reconstruction")) {
    return "Super Resolution (incluye el modelo 4.5), Ray Reconstruction, DLAA";
  }
  if (gpu.brand === "AMD") return "Usa AMD FSR según el juego";
  if (gpu.brand === "Intel") return "Usa Intel XeSS según el juego";
  return "Sin soporte de DLSS";
}

export default function SpanishSupportedCardsPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "es",
      datePublished: CHECKED,
      dateModified: CHECKED,
      mainEntityOfPage: PAGE_URL,
      image: `https://www.dlss5.net${OG_IMAGE_ES.url}`,
      author: { "@type": "Person", name: "liuyan-wjy", url: "https://www.dlss5.net/about" },
      publisher: { "@type": "Organization", name: "DLSS 5 Checker", url: "https://www.dlss5.net" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DLSS 5 Checker", item: "https://www.dlss5.net" },
        { "@type": "ListItem", position: 2, name: "Tarjetas compatibles con DLSS 5", item: PAGE_URL },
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-12">
        <nav aria-label="Idioma" className="mb-6 flex flex-wrap gap-x-4 text-sm text-muted-foreground">
          <span aria-current="page" className="inline-flex min-h-11 items-center font-medium text-foreground">Español</span>
          <Link href="/dlss-5-supported-cards" hrefLang="en" lang="en" className="inline-flex min-h-11 items-center hover:text-foreground">English</Link>
          <Link href="/pt/dlss-5-quais-placas" hrefLang="pt-BR" lang="pt-BR" className="inline-flex min-h-11 items-center hover:text-foreground">Português</Link>
          <Link href="/de/dlss-5-grafikkarten" hrefLang="de" lang="de" className="inline-flex min-h-11 items-center hover:text-foreground">Deutsch</Link>
          <Link href="/fr/dlss-5-cartes-compatibles" hrefLang="fr" lang="fr" className="inline-flex min-h-11 items-center hover:text-foreground">Français</Link>
          <Link href="/ko/dlss-5-supported-cards" hrefLang="ko" lang="ko" className="inline-flex min-h-11 items-center hover:text-foreground">한국어</Link>
        </nav>

        <article id="guia-es" className="space-y-12">
          <header>
            <p className="mb-3 text-sm font-semibold text-blue-400">
              Revisado el <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
            </p>
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              DLSS 5: ¿qué tarjetas gráficas son compatibles?
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Para usar NVIDIA DLSS 5 (renderizado neuronal guiado en 3D) en tu PC hoy necesitas una{" "}
              <strong className="text-foreground">GeForce RTX 50</strong>, de escritorio o de portátil, o un portátil{" "}
              <strong className="text-foreground">RTX Spark</strong>. Las RTX 40 lo recibirán más adelante, sin fecha
              todavía, y las RTX 30, RTX 20, GTX, AMD Radeon e Intel Arc no tienen DLSS 5 en local.
            </p>
          </header>

          <section className="grid gap-3 sm:grid-cols-2" aria-label="Resumen por serie">
            {STATUS_ORDER.map((status) => {
              const info = STATUS_COPY[status];
              return (
                <a
                  key={status}
                  href={`#status-${status}`}
                  className={`rounded-xl border p-4 transition-colors hover:border-blue-400 ${info.box}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${info.dot}`} aria-hidden="true" />
                    <span className="font-bold text-foreground">{info.short}</span>
                  </div>
                  <p className={`mt-1 text-sm font-semibold ${info.text}`}>{info.verdict}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">{info.note}</p>
                </a>
              );
            })}
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">DLSS 5 no es solo más FPS</h2>
            <p className="leading-relaxed text-foreground/85">
              Mucha gente asocia DLSS 5 con la generación de fotogramas (Multi Frame Generation), pero eso es parte
              de DLSS 4 y DLSS 4.5, que en las RTX 50 llega hasta Dynamic MFG 6X. DLSS 5 añade otra cosa: el{" "}
              <strong>3D-Guided Neural Rendering</strong>, que usa los datos de la escena, los vectores de movimiento
              y la iluminación del motor para mejorar en tiempo real la luz, las sombras y los materiales.
            </p>
            <p className="leading-relaxed text-foreground/85">
              A cambio, consume GPU. En octubre de 2026 NVIDIA publicó un modelo revisado un 24 % más pequeño (unos
              118 millones de parámetros), que según la compañía usa un 20 % menos de VRAM en 4K y la mitad de tiempo
              de GPU que la versión de septiembre. Aun así, conviene combinarlo con DLSS Super Resolution o Multi
              Frame Generation para mantener una buena tasa de fotogramas.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Respuesta rápida para las tarjetas más buscadas</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {popularCards.map((card) => {
                const info = STATUS_COPY[card.status];
                return (
                  <div key={card.name} className="rounded-xl border border-border bg-card/50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold">{card.name}</h3>
                      <span className={`text-xs font-semibold ${info.text}`}>{info.verdict}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{card.text}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Juegos disponibles, driver 621.24 y opción en la nube</h2>
            <p className="leading-relaxed text-foreground/85">
              Tener una RTX 50 no activa DLSS 5 en todos tus juegos: el juego tiene que haber recibido su parche
              oficial y necesitas un driver NVIDIA Game Ready reciente (<strong>621.24 WHQL</strong> o posterior
              cubre los cuatro juegos actuales).
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>
                <strong>NBA 2K27</strong> (desde el 3 de septiembre de 2026; modelo rápido desde el 16 de octubre): driver 616.64 o posterior, tecla F9 para comparar.{" "}
                <Link href="/games/nba-2k27-dlss-5" lang="en" className="text-blue-400 hover:underline">Guía en inglés</Link>
              </li>
              <li>
                <strong>Hogwarts Legacy</strong> (desde el 5 de noviembre): driver 621.14 o posterior, atajo Shift+Alt+B.{" "}
                <Link href="/games/hogwarts-legacy-dlss-5" lang="en" className="text-blue-400 hover:underline">Guía en inglés</Link>
              </li>
              <li>
                <strong>War Thunder</strong> (desde el 12 de noviembre): llegó con la gran actualización Eagle&apos;s Shadow.
              </li>
              <li>
                <strong>Where Winds Meet</strong> (desde el 23 y 24 de noviembre): driver 621.24 WHQL.{" "}
                <Link href="/games/where-winds-meet-dlss-5" lang="en" className="text-blue-400 hover:underline">Guía en inglés</Link>
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Si no tienes una RTX 50 (RTX 40, RTX 30, AMD, Mac o un portátil sin gráfica dedicada), la única vía
              oficial es <strong>GeForce NOW Ultimate</strong>, que ejecuta el juego en servidores RTX 5080. NVIDIA
              recomienda al menos 25 Mbps para 1080p a 60 FPS y necesitas tener el juego en PC.
            </p>
          </section>

          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
            placement="es-cards-guide"
            locale="es"
          />

          <UpdateAlertForm
            locale="es"
            defaultTopics={["rtx40", "games"]}
            sourcePage="/es/dlss-5-tarjetas-graficas"
          />

          <section className="space-y-8">
            <h2 className="text-2xl font-bold">Estado de las {ALL_GPUS.length} tarjetas que seguimos</h2>
            {STATUS_ORDER.map((status) => {
              const info = STATUS_COPY[status];
              const cards = ALL_GPUS.filter((gpu) => gpu.dlss5_support === status);
              return (
                <section key={status} id={`status-${status}`} className="scroll-mt-24 space-y-3">
                  <h3 className={`text-xl font-bold ${info.text}`}>{info.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{info.note}</p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {cards.map((gpu) => (
                      <li key={gpu.id} data-gpu-id={gpu.id} className="rounded-lg border border-border bg-card/40 p-3.5 text-sm">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                          <span className="font-semibold text-foreground">{gpu.name}</span>
                          <span className="text-xs text-muted-foreground">{formatMemory(gpu.vram)}</span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{formatFeatures(gpu)}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold">Preguntas frecuentes sobre la compatibilidad de DLSS 5</h2>
            {faqs.map((item) => (
              <div key={item.question}>
                <h3 className="mb-1 font-semibold">{item.question}</h3>
                <p className="text-sm leading-relaxed text-foreground/80">{item.answer}</p>
              </div>
            ))}
          </section>

          <section className="grid gap-3 sm:grid-cols-2">
            <Link href="/" lang="en" className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400">
              <div className="mb-1 font-semibold">Comprobador de GPU interactivo (inglés)</div>
              <p className="text-sm text-muted-foreground">Busca tu tarjeta exacta y mira qué funciones de DLSS tiene.</p>
            </Link>
            <Link href="/dlss-5-games" lang="en" className="rounded-lg border border-border p-4 transition-colors hover:border-blue-400">
              <div className="mb-1 font-semibold">Lista completa de juegos con DLSS 5 (inglés)</div>
              <p className="text-sm text-muted-foreground">Los 4 juegos disponibles y los anunciados por NVIDIA.</p>
            </Link>
          </section>

          <section className="text-sm leading-relaxed text-muted-foreground">
            <h2 className="mb-3 text-xl font-bold text-foreground">Fuentes oficiales</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><a href={SOURCES.nvidiaEs} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA España: tecnologías DLSS</a></li>
              <li><a href={SOURCES.launch} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA: presentación de DLSS 5 3D-Guided Neural Rendering</a></li>
              <li><a href={SOURCES.october} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA: modelo más ligero de octubre de 2026 y RTX Spark</a></li>
              <li><a href={SOURCES.november} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA: Hogwarts Legacy, War Thunder y Where Winds Meet</a></li>
              <li><a href={SOURCES.driver62124} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA: driver Game Ready 621.24 WHQL</a></li>
              <li><a href={SOURCES.rtx40Faq} className="text-blue-400 hover:underline" rel="noreferrer">NVIDIA: preguntas frecuentes sobre las RTX 40</a></li>
              <li><a href={SOURCES.gfnReqs} className="text-blue-400 hover:underline" rel="noreferrer">GeForce NOW: requisitos del sistema</a></li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}
