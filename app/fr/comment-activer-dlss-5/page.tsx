import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronDown, ExternalLink, ShieldAlert } from "lucide-react";
import FrSetupWizard from "@/components/FrSetupWizard";
import UpdateAlertForm from "@/components/UpdateAlertForm";
import UpgradeOptionsCard from "@/components/UpgradeOptionsCard";
import VideoEmbed from "@/components/VideoEmbed";
import { getGpuRetailerLinks } from "@/lib/affiliates";
import { OG_IMAGE_FR } from "@/lib/og-image";

const PAGE_URL = "https://www.dlss5.net/fr/comment-activer-dlss-5";
const TITLE = "Télécharger & activer DLSS 5 : pilote 621.24, jeux et aide";
const DESCRIPTION =
  "Pas d'installateur ni d'APK DLSS 5 officiel. Comment activer DLSS 5 avec le pilote NVIDIA 621.24 WHQL, menus par jeu, dépannage option grisée et alternatives.";
const PUBLISHED = "2026-12-14";
const CHECKED = "2026-12-19";
const CHECKED_LABEL = "19 décembre 2026";

const SOURCES = {
  nvidiaDriversFr: "https://www.nvidia.com/fr-fr/drivers/",
  nvidiaAppFr: "https://www.nvidia.com/fr-fr/software/nvidia-app/",
  nvidiaDlssFr: "https://www.nvidia.com/fr-fr/geforce/technologies/dlss/",
  nvidiaLaunch: "https://www.nvidia.com/en-us/geforce/news/dlss-5-3d-guided-neural-rendering/",
  nvidiaNovember:
    "https://www.nvidia.com/en-us/geforce/news/hogwarts-legacy-war-thunder-dlss-5-3d-guided-neural-rendering/",
  driver62124:
    "https://www.nvidia.com/en-us/geforce/news/warhammer-40000-dawn-of-war-4-geforce-rtx-spark-game-ready-driver/",
  gfnFr: "https://www.nvidia.com/fr-fr/geforce-now/memberships/",
  gfnReqsFr: "https://www.nvidia.com/fr-fr/geforce-now/system-reqs/",
  gfnWarThunder: "https://blogs.nvidia.com/blog/geforce-now-thursday-community-war-thunder-reward/",
  wtEagleShadow: "https://warthunder.com/en/game/changelog/current/1915",
  wtPatch261: "https://warthunder.com/en/game/changelog/current/1924",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/fr/comment-activer-dlss-5",
    languages: {
      en: "https://www.dlss5.net/dlss-5-download",
      "pt-BR": "https://www.dlss5.net/pt/como-ativar-dlss-5",
      de: "https://www.dlss5.net/de/dlss-5-aktivieren",
      fr: PAGE_URL,
      "x-default": "https://www.dlss5.net/dlss-5-download",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: PAGE_URL,
    locale: "fr_FR",
    images: [OG_IMAGE_FR],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE_FR.url],
  },
};

const LIVE_GAMES_FR = [
  {
    game: "NBA 2K27",
    href: "/games/nba-2k27-dlss-5",
    date: "3 sept. 2026 (modèle rapide 16 oct.)",
    driver: "616.64 WHQL+",
    menu: "Features → Video Settings → DLSS Neural Rendering",
    hotkey: "F9",
    gfn: "Oui (GFN Ultimate)",
  },
  {
    game: "Hogwarts Legacy",
    href: "/games/hogwarts-legacy-dlss-5",
    date: "5 nov. 2026",
    driver: "621.14 WHQL+",
    menu: "Game Settings → Display Settings → Upscale Type : NVIDIA DLSS → Neural Rendering",
    hotkey: "Shift+Alt+B",
    gfn: "Oui (GFN Ultimate)",
  },
  {
    game: "War Thunder",
    href: "/games/war-thunder-dlss-5",
    date: "11–12 nov. 2026 (modèle maj 25 nov.)",
    driver: "621.14 WHQL+",
    menu: "Settings → Graphics → Display → Neural Rendering",
    hotkey: "F9",
    gfn: "Oui (GFN Ultimate, 26 nov.)",
  },
  {
    game: "Where Winds Meet",
    href: "/games/where-winds-meet-dlss-5",
    date: "24 nov. 2026 (Europe) / 23 nov. (NA)",
    driver: "621.24 WHQL+",
    menu: "Patch officiel installé → Paramètres graphiques → DLSS 5 Neural Rendering",
    hotkey: "Curseurs en jeu",
    gfn: "Oui (GFN Ultimate)",
  },
  {
    game: "Metro 2033 Redux et Last Light Redux",
    href: "https://www.tweaktown.com/news/114252/metro-2033-redux-adds-official-dlss-5-support-as-part-of-its-next-gen-update/index.html",
    date: "22 oct. 2026",
    driver: "Minimum non publié",
    menu: "Paramètres vidéo : upscaler sur DLSS, puis activer DLSS-NR",
    hotkey: "–",
    gfn: "Non confirmé",
  },
  {
    game: "Assetto Corsa Rally",
    href: "https://framesgames.com/dlss-5-assetto-corsa-rally/",
    date: "19 nov. 2026",
    driver: "Minimum non publié",
    menu: "Paramètres graphiques ; le studio n'indique pas le menu exact",
    hotkey: "–",
    gfn: "Non confirmé",
  },
  {
    game: "Assetto Corsa EVO",
    href: "https://framesgames.com/dlss-5-assetto-corsa-evo/",
    date: "9 déc. 2026",
    driver: "Minimum non publié",
    menu: "Paramètres graphiques → section Neural Rendering (7 réglages)",
    hotkey: "–",
    gfn: "Oui selon Notebookcheck",
  },
];

const TROUBLESHOOTING_FR = [
  {
    symptom: "L'option « Neural Rendering » n'apparaît pas du tout",
    cause: "L'un des 3 maillons officiels manque : carte non RTX 50 / RTX Spark, jeu non patché, ou titre absent des 8 jeux live.",
    fix: "Vérifiez d'abord que le jeu figure bien dans le tableau ci-dessus, que son téléchargement Steam / Epic est terminé, et que votre pilote respecte le minimum requis par le jeu (616.64+, 621.14+ ou 621.24 WHQL+ recommandé pour couvrir les 4 jeux de la liste NVIDIA).",
  },
  {
    symptom: "Le bouton est présent mais grisé sur une RTX 50",
    cause: "Dans des jeux comme Hogwarts Legacy, Neural Rendering dépend directement de l'upscaler actif.",
    fix: "Sélectionnez d'abord « Upscale Type : NVIDIA DLSS », enregistrez, puis redémarrez le jeu. Si le bouton reste grisé, faites une installation propre du pilote via NVIDIA App.",
  },
  {
    symptom: "Option grisée sur un PC portable gamer RTX 50",
    cause: "Windows ou Optimus lance parfois le jeu sur le chipset graphique intégré (iGPU) au lieu de la RTX 50.",
    fix: "Allez dans Paramètres Windows → Système → Écran → Graphiques, sélectionnez le jeu et forcez « Hautes performances (NVIDIA GeForce RTX 50) », ou activez le mode dGPU / MUX Switch.",
  },
  {
    symptom: "Forte baisse de FPS après l'activation",
    cause: "Contrairement au DLSS Super Resolution, le rendu neuronal DLSS 5 recalcule l'éclairage et consomme du temps GPU.",
    fix: "Gardez DLSS 5 activé mais passez DLSS Super Resolution en mode Équilibré ou Performance et activez le Multi Frame Generation sur votre RTX 50 pour compenser le coût GPU.",
  },
  {
    symptom: "Windows 10 vs Windows 11 : quel système faut-il ?",
    cause: "Confusion fréquente entre la compatibilité du pilote NVIDIA et les exigences propres à chaque jeu.",
    fix: "NVIDIA liste Windows 10 64 bits et Windows 11 pour le pilote Game Ready 621.47 WHQL (1er décembre 2026). Toutefois, chaque jeu impose ses propres prérequis système — vérifiez la fiche du jeu avant de diagnostiquer un bug pilote.",
  },
  {
    symptom: "Vous avez une RTX 40, RTX 30, AMD Radeon, PS5 ou Mac",
    cause: "En local, DLSS 5 est réservé aux RTX 50 et RTX Spark. Les RTX 40 sont prévues sans date ; les RTX 30/20, AMD, consoles et Mac ne le prennent pas en charge en natif.",
    fix: "Évitez tout faux utilitaire « DLSS 5 Download ». Le seul accès officiel sans RTX 50 est GeForce NOW Ultimate (21,99 €/mois, serveurs européens RTX 5080) — sur PS5, Xbox ou Switch 2, il faut passer par un autre écran compatible avec votre version PC du jeu.",
  },
];

const FAQ_FR = [
  {
    question: "Où télécharger DLSS 5 officiellement sur PC ?",
    answer:
      "Il n'existe aucun installateur séparé à télécharger pour DLSS 5. Vous l'obtenez uniquement en installant le pilote officiel NVIDIA Game Ready requis par le jeu (621.24 WHQL ou plus récent recommandé pour couvrir les 4 jeux de la liste NVIDIA) via NVIDIA App ou nvidia.fr, puis en mettant à jour un titre compatible (NBA 2K27, Hogwarts Legacy, War Thunder ou Where Winds Meet).",
  },
  {
    question: "Comment activer DLSS 5 dans un jeu compatible ?",
    answer:
      "DLSS 5 ne s'active pas par un bouton global dans NVIDIA App : lancez le jeu à jour sur une carte RTX 50 ou RTX Spark, ouvrez ses paramètres graphiques, activez NVIDIA DLSS comme upscaler si nécessaire (comme dans Hogwarts Legacy), puis activez DLSS Neural Rendering. Vous pouvez comparer l'avant/après avec F9 dans NBA 2K27 et Shift+Alt+B dans Hogwarts Legacy.",
  },
  {
    question: "Quel pilote NVIDIA faut-il pour tous les jeux DLSS 5 ?",
    answer:
      "Le pilote Game Ready 621.24 WHQL (ou plus récent, comme le 621.47 WHQL du 1er décembre 2026) couvre les 4 jeux de la liste NVIDIA. Pour Metro Redux, Assetto Corsa Rally et Assetto Corsa EVO, aucun minimum n'est publié : prenez le plus récent. NBA 2K27 demande au minimum le 616.64 WHQL, tandis que Hogwarts Legacy et War Thunder demandent au minimum le 621.14 WHQL.",
  },
  {
    question: "Existe-t-il un DLSS 5 APK pour Android ou un téléchargement pour PS5 et Mac ?",
    answer:
      "Non. Tout fichier présenté comme « DLSS 5 APK », « DLSS 5 PS5 » ou « DLSS 5.exe » est non officiel et potentiellement dangereux. Sur smartphone, Mac, PS5 (via un autre écran) ou PC ancien, la seule méthode officielle consiste à streamer la version PC via GeForce NOW Ultimate (21,99 €/mois).",
  },
  {
    question: "Faut-il utiliser DLSS 5 Swapper ou DLSS 5 Manager pour activer DLSS 5 ?",
    answer:
      "Non pour un usage officiel. Les guides qui recommandent DLSS 5 Manager ou DLSS 5 Swapper reposent sur des contournements communautaires non signés par NVIDIA, avec des risques de faux exécutables malveillants, d'instabilité et de sanctions anti-triche en multijoueur. Nous ne fournissons ni lien de téléchargement ni tutoriel pour ces mods.",
  },
  {
    question: "Peut-on activer DLSS 5 sur une RTX 4060, RTX 4070 ou RTX 4090 ?",
    answer:
      "Pas encore en local. Au 19 décembre 2026, NVIDIA indique toujours que le support de la série RTX 40 est prévu après l'optimisation de la gamme RTX 50, sans date officielle. En attendant, les cartes RTX 40 gardent DLSS 4.5 (Super Resolution, Ray Reconstruction, Frame Generation) et peuvent tester DLSS 5 via GeForce NOW Ultimate.",
  },
];

export default function FrenchSetupGuidePage() {
  const rtx5060TiLinks = getGpuRetailerLinks(
    { id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" },
    "fr",
  );
  const rtx5070LaptopLinks = getGpuRetailerLinks(
    { id: "rtx-5070-laptop", name: "NVIDIA GeForce RTX 5070 Laptop GPU" },
    "fr",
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
      inLanguage: "fr",
      datePublished: PUBLISHED,
      dateModified: CHECKED,
      image: OG_IMAGE_FR.url,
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
        "Télécharger DLSS 5",
        "Comment activer DLSS 5",
        "Pilote NVIDIA Game Ready 621.24 WHQL",
        "GeForce NOW Ultimate France",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Cartes compatibles DLSS 5",
          item: "https://www.dlss5.net/fr/dlss-5-cartes-compatibles",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Télécharger & activer DLSS 5",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "fr",
      mainEntity: FAQ_FR.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-7 sm:py-9">
        <nav aria-label="Fil d'Ariane" className="mb-4 text-sm text-muted-foreground">
          <Link href="/fr/dlss-5-cartes-compatibles" className="hover:text-foreground">
            DLSS 5 (Français)
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground/90">Télécharger &amp; activer</span>
        </nav>

        {/* Answer-First Hero */}
        <header className="mb-5">
          <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-emerald-300">
              Guide indépendant · Pilote 621.24 WHQL+
            </span>
            <span className="text-muted-foreground">
              Vérifié le <time dateTime={CHECKED}>{CHECKED_LABEL}</time>
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-[-0.022em] text-foreground [text-wrap:balance] sm:text-4xl">
            Comment télécharger et activer DLSS 5 sur PC
          </h1>
          <p className="mt-3 text-base leading-relaxed text-foreground/90 [text-wrap:pretty] sm:text-lg">
            <strong>Il n&apos;y a aucun installateur séparé ni fichier APK à télécharger pour DLSS 5.</strong>{" "}
            Pour l&apos;activer sur votre PC Windows, il vous faut simplement trois choses : une carte{" "}
            <strong>GeForce RTX 50</strong> (ou un PC portable RTX Spark), le pilote{" "}
            <strong>NVIDIA Game Ready 621.24 WHQL</strong> (ou plus récent) via NVIDIA App, et l&apos;un
            des <strong>8 jeux déjà mis à jour</strong> (dont <em>NBA 2K27</em>,{" "}
            <em>Hogwarts Legacy</em>, <em>War Thunder</em> ou <em>Where Winds Meet</em>). Pour RTX Spark, NVIDIA confirme ces quatre jeux.
          </p>

          {/* 3-Fact Summary Strip */}
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <p className="text-xs font-medium text-emerald-300">Où récupérer DLSS 5</p>
              <p className="mt-0.5 text-base font-bold text-foreground">NVIDIA App / nvidia.fr</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Gratuit avec le pilote 621.24 WHQL+ et la mise à jour du jeu.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <p className="text-xs font-medium text-blue-300">Où l&apos;activer</p>
              <p className="mt-0.5 text-base font-bold text-foreground">Dans les options du jeu</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Pas de bouton global dans NVIDIA App (raccourcis F9 / Shift+Alt+B).
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <p className="text-xs font-medium text-amber-300">Vous n&apos;avez pas de RTX 50 ?</p>
              <p className="mt-0.5 text-base font-bold text-foreground">GeForce NOW Ultimate</p>
              <p className="mt-1 text-xs text-muted-foreground">
                21,99 €/mois sur serveurs européens RTX 5080, sans aucun mod.
              </p>
            </div>
          </div>

          {/* Jump Navigation */}
          <nav aria-label="Sommaire de la page" className="mt-4 flex flex-wrap gap-2 text-xs">
            {[
              { href: "#assistant", label: "Assistant" },
              { href: "#chaine-officielle", label: "Officiel vs pièges" },
              { href: "#jeux-menus", label: "8 jeux & menus" },
              { href: "#depannage", label: "Dépannage" },
              { href: "#faux-fichiers", label: "Risques mods" },
              { href: "#alternatives", label: "Sans RTX 50" },
              { href: "#faq", label: "FAQ" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/10 bg-white/[0.02] px-3 text-muted-foreground transition-colors [@media(hover:hover)]:hover:border-blue-400 [@media(hover:hover)]:hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Interactive Diagnostic & Setup Wizard */}
        <FrSetupWizard />

        {/* Bespoke Static SVG Diagram: Official 3-Link Pipeline vs Fake Downloads */}
        <section id="chaine-officielle" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Comment obtenir DLSS 5 sans risque (et éviter les faux téléchargements)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            En tapant <em>« DLSS 5 download »</em> sur Google, on tombe vite sur des utilitaires tiers
            (DLSS 5 Swapper, gestionnaires non officiels) ou des archives douteuses. Voici en un coup
            d&apos;œil la vraie méthode NVIDIA face aux téléchargements à éviter.
          </p>

          <figure
            aria-labelledby="fr-pipeline-caption"
            className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-6"
          >
            {/* Desktop / Tablet SVG Flowchart */}
            <svg
              viewBox="0 0 680 250"
              className="hidden h-auto w-full sm:block"
              role="img"
              aria-label="Schéma comparant la méthode officielle NVIDIA en 3 étapes (GPU RTX 50 ou RTX Spark, pilote Game Ready 621.24 WHQL via NVIDIA App, puis patch et menu graphique du jeu) face aux faux fichiers DLSS 5 .exe, APK Android et mods non signés présentant des risques malware et anti-triche."
            >
              {/* Official Row Header */}
              <text x="8" y="22" fill="#6ee7b7" fontSize="13" fontWeight="700">
                Méthode officielle NVIDIA (0 € · sans risque)
              </text>

              {/* Box 1 */}
              <rect x="8" y="34" width="196" height="78" rx="10" fill="rgba(16,185,129,0.10)" stroke="rgba(52,211,153,0.45)" strokeWidth="1.2" />
              <text x="22" y="57" fill="#a7f3d0" fontSize="12" fontWeight="700">Étape 1 · Matériel</text>
              <text x="22" y="76" fill="#f8fafc" fontSize="13" fontWeight="700">RTX 50 ou RTX Spark</text>
              <text x="22" y="95" fill="rgba(255,255,255,0.75)" fontSize="12">PC fixe, portable ou GFN</text>

              {/* Arrow 1 -> 2 */}
              <line x1="206" y1="73" x2="236" y2="73" stroke="#34d399" strokeWidth="2" />
              <polygon points="236,68 245,73 236,78" fill="#34d399" />

              {/* Box 2 */}
              <rect x="246" y="34" width="196" height="78" rx="10" fill="rgba(59,130,246,0.10)" stroke="rgba(96,165,250,0.45)" strokeWidth="1.2" />
              <text x="260" y="57" fill="#93c5fd" fontSize="12" fontWeight="700">Étape 2 · Pilote</text>
              <text x="260" y="76" fill="#f8fafc" fontSize="13" fontWeight="700">Game Ready 621.24+</text>
              <text x="260" y="95" fill="rgba(255,255,255,0.75)" fontSize="12">Via NVIDIA App ou nvidia.fr</text>

              {/* Arrow 2 -> 3 */}
              <line x1="444" y1="73" x2="474" y2="73" stroke="#60a5fa" strokeWidth="2" />
              <polygon points="474,68 483,73 474,78" fill="#60a5fa" />

              {/* Box 3 */}
              <rect x="484" y="34" width="188" height="78" rx="10" fill="rgba(16,185,129,0.14)" stroke="rgba(52,211,153,0.55)" strokeWidth="1.2" />
              <text x="498" y="57" fill="#a7f3d0" fontSize="12" fontWeight="700">Étape 3 · En jeu</text>
              <text x="498" y="76" fill="#f8fafc" fontSize="13" fontWeight="700">Menu Neural Rendering</text>
              <text x="498" y="95" fill="rgba(255,255,255,0.75)" fontSize="12">8 jeux (F9 / Shift+Alt+B)</text>

              {/* Divider */}
              <line x1="8" y1="136" x2="672" y2="136" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

              {/* Warning Row */}
              <text x="8" y="160" fill="#fca5a5" fontSize="13" fontWeight="700">
                À éviter : faux fichiers et mods non officiels sur Google
              </text>
              <rect x="8" y="172" width="320" height="66" rx="10" fill="rgba(239,68,68,0.09)" stroke="rgba(248,113,113,0.38)" strokeWidth="1.2" />
              <text x="22" y="196" fill="#fecaca" fontSize="12.5" fontWeight="700">Faux « DLSS 5 Installer.exe » / APK Android</text>
              <text x="22" y="216" fill="rgba(255,255,255,0.75)" fontSize="12">Aucun fichier autonome officiel → risque malware</text>

              <rect x="344" y="172" width="328" height="66" rx="10" fill="rgba(245,158,11,0.08)" stroke="rgba(251,191,36,0.38)" strokeWidth="1.2" />
              <text x="358" y="196" fill="#fde68a" fontSize="12.5" fontWeight="700">Mods tiers (DLSS 5 Swapper / Manager / forks)</text>
              <text x="358" y="216" fill="rgba(255,255,255,0.75)" fontSize="12">DLL non signées · risque anti-triche &amp; chute FPS</text>
            </svg>

            {/* Mobile Vertical Pipeline Diagram */}
            <div className="space-y-2.5 sm:hidden">
              <p className="text-xs font-bold text-emerald-300">
                Circuit officiel NVIDIA (0 € · Sécurisé)
              </p>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                <p className="text-xs font-bold text-emerald-200">Étape 1 · Matériel</p>
                <p className="text-sm font-bold text-foreground">RTX 50 ou RTX Spark</p>
                <p className="text-xs text-muted-foreground">Desktop, PC portable ou GeForce NOW Ultimate</p>
              </div>
              <p className="text-center text-xs font-bold text-emerald-400" aria-hidden="true">↓</p>
              <div className="rounded-xl border border-blue-500/40 bg-blue-500/10 p-3">
                <p className="text-xs font-bold text-blue-200">Étape 2 · Pilote</p>
                <p className="text-sm font-bold text-foreground">Game Ready 621.24 WHQL+</p>
                <p className="text-xs text-muted-foreground">Via NVIDIA App ou nvidia.fr uniquement</p>
              </div>
              <p className="text-center text-xs font-bold text-blue-400" aria-hidden="true">↓</p>
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 p-3">
                <p className="text-xs font-bold text-emerald-200">Étape 3 · En jeu</p>
                <p className="text-sm font-bold text-foreground">Menu Neural Rendering</p>
                <p className="text-xs text-muted-foreground">8 jeux live (raccourcis F9 / Shift+Alt+B)</p>
              </div>
              <div className="mt-3 border-t border-white/10 pt-3 space-y-2">
                <p className="text-xs font-bold text-red-300">
                  À éviter sur Google
                </p>
                <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-3">
                  <p className="text-xs font-bold text-red-200">Faux « DLSS 5 Installer.exe » / APK Android</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Aucun exécutable autonome officiel → risque malware.</p>
                </div>
                <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3">
                  <p className="text-xs font-bold text-amber-200">Mods tiers (DLSS 5 Swapper / Manager)</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">DLL non signées · risque anti-triche &amp; chute de FPS.</p>
                </div>
              </div>
            </div>

            <figcaption id="fr-pipeline-caption" className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Téléchargez toujours vos pilotes directement depuis{" "}
              <a
                href={SOURCES.nvidiaAppFr}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                NVIDIA App (nvidia.fr)
              </a>{" "}
              ou la{" "}
              <a
                href={SOURCES.nvidiaDriversFr}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                page officielle des pilotes NVIDIA
              </a>
              . Ce site est un guide indépendant et ne propose aucun fichier à télécharger.
            </figcaption>
          </figure>
        </section>

        {/* Section: 8 Live Games Exact Menu Paths */}
        <section id="jeux-menus" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Les 8 jeux compatibles DLSS 5 : pilote, menu exact et raccourci
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Mettre le pilote à jour ne suffit pas si le jeu lui-même ne gère pas encore DLSS 5. Au{" "}
            {CHECKED_LABEL}, huit jeux PC l&apos;intègrent — dont{" "}
            <strong>deux gratuits (Free-to-Play)</strong> pour tester sans rien payer :{" "}
            <em>War Thunder</em> et <em>Where Winds Meet</em>.
          </p>

          {/* Desktop Table */}
          <div className="mt-5 hidden overflow-hidden rounded-xl border border-white/10 md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/[0.04] text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Jeu</th>
                  <th className="px-4 py-3 font-semibold">Pilote requis</th>
                  <th className="px-4 py-3 font-semibold">Où l&apos;activer dans le jeu</th>
                  <th className="px-4 py-3 font-semibold">Raccourci</th>
                  <th className="px-4 py-3 font-semibold">GeForce NOW</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {LIVE_GAMES_FR.map((row) => (
                  <tr key={row.game}>
                    <td className="px-4 py-3">
                      <Link href={row.href} lang="en" className="font-semibold text-blue-400 hover:underline">
                        {row.game}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted-foreground">{row.date}</p>
                    </td>
                    <td className="px-4 py-3 font-medium tabular-nums text-foreground/90">{row.driver}</td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-foreground/85">{row.menu}</td>
                    <td className="px-4 py-3 font-mono text-xs text-emerald-300">{row.hotkey}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.gfn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="mt-5 space-y-3 md:hidden">
            {LIVE_GAMES_FR.map((row) => (
              <div
                key={`fr-mobile-${row.game}`}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <Link href={row.href} lang="en" className="inline-flex min-h-11 items-center font-bold text-blue-400 hover:underline">
                    {row.game} →
                  </Link>
                  <span className="font-mono text-xs font-semibold text-emerald-300">{row.hotkey}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{row.date}</p>
                <dl className="mt-2.5 space-y-1.5 text-xs">
                  <div>
                    <dt className="text-muted-foreground">Pilote minimal</dt>
                    <dd className="font-semibold text-foreground">{row.driver}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Chemin menu</dt>
                    <dd className="font-medium text-foreground/90">{row.menu}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Cloud GeForce NOW</dt>
                    <dd className="text-foreground/80">{row.gfn}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Troubleshooting */}
        <section id="depannage" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            DLSS 5 absent, grisé ou FPS en baisse ? Les solutions rapides
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {TROUBLESHOOTING_FR.map((item) => (
              <article
                key={item.symptom}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
              >
                <h3 className="flex items-start gap-2 text-sm font-bold text-foreground sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>{item.symptom}</span>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground/85">Cause :</strong> {item.cause}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">
                  <strong className="text-emerald-300">Solution :</strong> {item.fix}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Section: Fake downloads, APK & Mods risks */}
        <section id="faux-fichiers" className="my-12 rounded-2xl border border-red-500/25 bg-red-500/[0.05] p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
            <ShieldAlert className="h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <span>Attention aux faux « DLSS 5 Download », APK Android et mods non officiels</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85 [text-wrap:pretty]">
            Si vous recherchez <em>« télécharger DLSS 5 »</em> ou <em>« comment activer DLSS 5 sur RTX 30 / 40 »</em>,
            vous croiserez des pages proposant <strong>DLSS 5 Swapper</strong>, <strong>DLSS 5 Manager</strong>{" "}
            ou des fichiers APK Android. Voici les trois réalités à connaître avant de cliquer :
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>
                <strong>Aucun APK officiel sur Android / iOS :</strong> DLSS 5 tourne exclusivement sur
                Windows PC avec RTX 50 / RTX Spark. Sur mobile, seul le streaming GeForce NOW est légitime.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>
                <strong>Risque anti-triche et malwares :</strong> Remplacer des DLL système ou injecter un
                mod communautaire dans un jeu en ligne (comme <em>War Thunder</em>) peut déclencher un
                bannissement anti-cheat ou exposer votre PC à des copies piégées.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>
                <strong>Performances dégradées hors RTX 50 :</strong> Les essais communautaires sur cartes
                anciennes entraînent généralement des chutes de framerate sévères et des artefacts visuels.
                Pour l&apos;analyse complète des risques, lisez notre{" "}
                <Link href="/dlss-5-mods" lang="en" className="text-blue-400 hover:underline">
                  dossier sur les mods DLSS 5 (en anglais)
                </Link>
                .
              </span>
            </li>
          </ul>
        </section>

        {/* Official Click-to-Load Video */}
        <VideoEmbed
          id="GPCM-PHjmWw"
          title="Hogwarts Legacy | DLSS 5 Launch Trailer"
          channel="NVIDIA GeForce"
          caption="Bande-annonce officielle NVIDIA illustrant le rendu neuronal DLSS 5 en direct dans Hogwarts Legacy (activez ensuite Shift+Alt+B en jeu pour comparer)."
          locale="fr"
        />

        {/* Section: Cloud & RTX 50 Alternatives in France */}
        <section id="alternatives" className="my-12">
          <h2 className="text-2xl font-bold tracking-[-0.012em] text-foreground">
            Pas de RTX 50 ? Comment tester DLSS 5 en France malgré tout
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Avec une RTX 40 (support prévu sans date), une RTX 30/20, une carte AMD ou un Mac,{" "}
            <strong>GeForce NOW Ultimate (21,99 €/mois en France et en Europe)</strong> vous laisse
            lancer 4 jeux DLSS 5 confirmés (<em>NBA 2K27</em>, <em>Hogwarts Legacy</em>, <em>War Thunder</em> et{" "}
            <em>Where Winds Meet</em>) sur des
            serveurs européens RTX 5080 (forfait mensuel limité à 100 heures/mois). Sur console (PS5,
            Xbox, Switch 2), il faut utiliser un autre écran compatible avec votre version PC du jeu. Si
            vous prévoyez d&apos;acheter une carte locale, visez 12 Go à 16 Go de VRAM pour être à
            l&apos;aise en 1440p.
          </p>

          <UpgradeOptionsCard
            gpu={{ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070", dlss5_support: "confirmed" }}
            placement="fr-comment-activer-dlss-5"
            locale="fr"
            heading="Tester DLSS 5 en France : GeForce NOW Ultimate ou cartes RTX 50 sur Amazon.fr"
            featuredLinks={[...rtx5060TiLinks, ...rtx5070LaptopLinks]}
          />

          <UpdateAlertForm
            sourcePage="fr-comment-activer-dlss-5"
            locale="fr"
            heading="Prévenu par e-mail dès que RTX 40 ou un nouveau jeu est compatible"
            description="Un seul court message quand NVIDIA annonce la date RTX 40 ou qu'un nouveau jeu reçoit DLSS 5. Double opt-in, zéro spam."
          />
        </section>

        {/* FAQ Section */}
        <section id="faq" className="my-12">
          <h2 className="mb-4 text-2xl font-bold tracking-[-0.012em] text-foreground">
            Questions fréquentes sur DLSS 5
          </h2>
          <div className="space-y-2.5">
            {FAQ_FR.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Sources, Author Trust & Cross-Language Links */}
        <section className="my-10 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm">
          <h2 className="text-lg font-bold text-foreground">Sources officielles, révision et guides liés</h2>
          <p className="author mt-1 text-xs text-foreground/90">
            Auteur :{" "}
            <Link href="/about" rel="author" className="text-blue-400 hover:underline">
              liuyan-wjy
            </Link>{" "}
            · Dernière vérification le <time dateTime={CHECKED}>{CHECKED_LABEL}</time>.
          </p>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm">
            <li>
              <a
                href={SOURCES.nvidiaDriversFr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA France : Téléchargement officiel des pilotes Game Ready
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.nvidiaAppFr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA App (France)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.driver62124}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                Notes officielles du pilote Game Ready 621.24 WHQL
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnFr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                Offres GeForce NOW Ultimate en France (21,99 €/mois)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.gfnWarThunder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                NVIDIA GeForce NOW Thursday : confirmation War Thunder DLSS 5 (26 nov. 2026)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.wtEagleShadow}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                War Thunder : notes de mise à jour Eagle&apos;s Shadow (11 nov. 2026)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={SOURCES.wtPatch261}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-400 hover:underline"
              >
                War Thunder : correctif 2.61.0.42 — modèle Neural Rendering mis à jour (25 nov. 2026)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-3 text-xs">
            <Link href="/fr/dlss-5-cartes-compatibles" className="text-blue-400 hover:underline">
              Cartes graphiques compatibles DLSS 5
            </Link>
            <Link href="/fr/dlss-5-ps5" className="text-blue-400 hover:underline">
              DLSS 5 sur PS5, PS5 Pro &amp; Switch 2
            </Link>
            <Link href="/dlss-5-download" lang="en" className="text-blue-400 hover:underline">
              English setup guide
            </Link>
            <Link href="/de/dlss-5-aktivieren" lang="de" className="text-blue-400 hover:underline">
              Deutsch: DLSS 5 aktivieren
            </Link>
            <Link href="/pt/como-ativar-dlss-5" lang="pt-BR" className="text-blue-400 hover:underline">
              Português: Como ativar o DLSS 5
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
