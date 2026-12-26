"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clipboard,
  Cloud,
  ExternalLink,
  ShieldAlert,
  Sliders,
} from "lucide-react";
import {
  getGeForceNowLink,
  getGpuRetailerLinks,
  linkRel,
  trackRetailerClick,
} from "@/lib/affiliates";
import { trackAnalyticsEvent } from "@/lib/analytics";

type HardwareChoice = "rtx-50" | "rtx-40" | "rtx-30-old" | "amd-intel" | "console-mobile";
type GameChoice = "hogwarts" | "nba2k27" | "warthunder" | "wwm" | "other";
type IssueChoice = "first-setup" | "missing-greyed" | "fps-drop" | "laptop-igpu";

const HARDWARE_OPTIONS: Array<{ id: HardwareChoice; label: string; tag: string }> = [
  { id: "rtx-50", label: "RTX 50 / RTX Spark", tag: "Compatible en local" },
  { id: "rtx-40", label: "RTX 40 (4060–4090)", tag: "Prévu plus tard" },
  { id: "rtx-30-old", label: "RTX 30 / 20 / GTX", tag: "Via le cloud" },
  { id: "amd-intel", label: "AMD Radeon / Intel", tag: "Via le cloud" },
  { id: "console-mobile", label: "PS5 / Xbox / Mac / Mobile", tag: "Via le cloud" },
];

const GAME_OPTIONS: Record<
  GameChoice,
  {
    label: string;
    live: boolean;
    driver: string;
    menu: string;
    hotkey: string;
    gfnConfirmed: boolean;
    note: string;
  }
> = {
  hogwarts: {
    label: "Hogwarts Legacy",
    live: true,
    driver: "621.14 WHQL ou plus récent (621.24+ recommandé)",
    menu: "Game Settings → Display Settings → Upscale Type : NVIDIA DLSS → Neural Rendering",
    hotkey: "Shift+Alt+B",
    gfnConfirmed: true,
    note: "L'option Neural Rendering reste grisée tant que « Upscale Type » n'est pas réglé sur NVIDIA DLSS.",
  },
  nba2k27: {
    label: "NBA 2K27",
    live: true,
    driver: "616.64 WHQL ou plus récent (621.24+ recommandé)",
    menu: "Features → Video Settings → DLSS Neural Rendering",
    hotkey: "F9",
    gfnConfirmed: true,
    note: "Premier jeu lancé (3 sept. 2026), mis à jour le 16 octobre avec le modèle plus rapide (~50 % de coût GPU en moins).",
  },
  warthunder: {
    label: "War Thunder",
    live: true,
    driver: "621.14 WHQL ou plus récent (621.24+ recommandé)",
    menu: "Settings → Graphics → Display → Neural Rendering",
    hotkey: "Non documenté (interrupteur menu)",
    gfnConfirmed: true,
    note: "Gratuit (Free-to-Play) sur PC (modèle amélioré le 25 nov.) ; disponible en local sur RTX 50 / RTX Spark et en streaming sur GeForce NOW Ultimate depuis le 26 nov. 2026.",
  },
  wwm: {
    label: "Where Winds Meet",
    live: true,
    driver: "621.24 WHQL ou plus récent",
    menu: "Patch du 24 nov. 2026 (Europe) → Paramètres graphiques → DLSS 5 Neural Rendering",
    hotkey: "Interrupteur & curseurs personnalisés en jeu",
    gfnConfirmed: true,
    note: "Gratuit (Free-to-Play) ; disponible en local sur RTX 50 / RTX Spark et en streaming sur GeForce NOW Ultimate.",
  },
  other: {
    label: "Autre jeu PC",
    live: false,
    driver: "Aucune activation officielle globale",
    menu: "DLSS 5 exige une intégration native par les développeurs du jeu",
    hotkey: "Indisponible",
    gfnConfirmed: false,
    note: "NVIDIA App ne force pas DLSS 5 dans les jeux non patchés. Vérifiez notre suivi des jeux annoncés avant d'installer un mod tiers.",
  },
};

const ISSUE_OPTIONS: Array<{ id: IssueChoice; label: string }> = [
  { id: "missing-greyed", label: "Option absente / grisée" },
  { id: "first-setup", label: "Première mise en route" },
  { id: "fps-drop", label: "Chute de FPS" },
  { id: "laptop-igpu", label: "PC portable (puce intégrée)" },
];

const CHECKLIST_ITEMS = [
  { id: "gpu", label: "Carte GeForce RTX 50 ou RTX Spark bien détectée dans Windows" },
  { id: "driver", label: "Pilote NVIDIA Game Ready requis installé (621.24 WHQL+ couvre les 4 jeux de la liste NVIDIA)" },
  { id: "patch", label: "Jeu à jour sur Steam, Epic ou son lanceur officiel" },
  { id: "upscaler", label: "NVIDIA DLSS choisi comme upscaler avant d'activer Neural Rendering" },
] as const;

const SHARED_STEP_IDS = new Set(["gpu", "driver"]);

export default function FrSetupWizard() {
  const [hardware, setHardware] = useState<HardwareChoice>("rtx-50");
  const [game, setGame] = useState<GameChoice>("hogwarts");
  const [issue, setIssue] = useState<IssueChoice>("missing-greyed");
  const [sharedChecked, setSharedChecked] = useState<string[]>([]);
  const [gameChecked, setGameChecked] = useState<Record<GameChoice, string[]>>({
    hogwarts: [],
    nba2k27: [],
    warthunder: [],
    wwm: [],
    other: [],
  });
  const [copyState, setCopyState] = useState<{
    status: "idle" | "copied" | "error";
    game: GameChoice | null;
  }>({ status: "idle", game: null });
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const gameData = GAME_OPTIONS[game];
  const isLocalReady = hardware === "rtx-50" && gameData.live;
  const isRtx40 = hardware === "rtx-40";
  const isConsoleOrMobile = hardware === "console-mobile";
  const gfnLink = getGeForceNowLink("fr");
  const desktopCardLinks = [
    getGpuRetailerLinks({ id: "rtx-5060-ti", name: "NVIDIA GeForce RTX 5060 Ti" }, "fr")[0],
    getGpuRetailerLinks({ id: "rtx-5070", name: "NVIDIA GeForce RTX 5070" }, "fr")[0],
  ].filter(Boolean);
  const laptopSystemLinks = [
    getGpuRetailerLinks(
      { id: "rtx-5060-laptop", name: "NVIDIA GeForce RTX 5060 Laptop GPU" },
      "fr",
    )[0],
    getGpuRetailerLinks(
      { id: "rtx-5070-laptop", name: "NVIDIA GeForce RTX 5070 Laptop GPU" },
      "fr",
    )[0],
  ].filter(Boolean);
  const hardwareLinks = isConsoleOrMobile ? laptopSystemLinks : desktopCardLinks;

  const checkedSteps = [...sharedChecked, ...(gameChecked[game] ?? [])];
  const isCopiedForGame = copyState.status === "copied" && copyState.game === game;
  const isCopyErrorForGame = copyState.status === "error" && copyState.game === game;

  function emitInteract(
    step: string,
    value: string,
    nextState?: { hardware?: HardwareChoice; game?: GameChoice },
  ) {
    trackAnalyticsEvent("FR Setup Wizard", "fr_setup_wizard_interact", {
      step,
      value,
      hardware: nextState?.hardware ?? hardware,
      game: nextState?.game ?? game,
    });
  }

  function toggleStep(id: string) {
    if (SHARED_STEP_IDS.has(id)) {
      setSharedChecked((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
      return;
    }
    setGameChecked((prev) => {
      const current = prev[game] ?? [];
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      return { ...prev, [game]: next };
    });
  }

  async function handleCopySummary() {
    const activeGame = game;
    const summary = [
      `DLSS 5 — ${gameData.label}`,
      `Pilote requis : ${gameData.driver}`,
      `Chemin menu : ${gameData.menu}`,
      `Raccourci : ${gameData.hotkey}`,
      `Source : https://www.dlss5.net/fr/comment-activer-dlss-5`,
    ].join("\n");
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(summary);
      setCopyState({ status: "copied", game: activeGame });
      emitInteract("copy_checklist", activeGame);
      copyTimerRef.current = setTimeout(() => {
        setCopyState((prev) =>
          prev.game === activeGame ? { status: "idle", game: null } : prev,
        );
      }, 2400);
    } catch {
      setCopyState({ status: "error", game: activeGame });
      copyTimerRef.current = setTimeout(() => {
        setCopyState((prev) =>
          prev.game === activeGame ? { status: "idle", game: null } : prev,
        );
      }, 4000);
    }
  }

  const issueAdvice: Record<IssueChoice, string> = {
    "first-setup":
      `Installez le pilote requis pour ${gameData.label} (${gameData.driver} ; 621.24 WHQL+ couvre les 4 jeux de la liste NVIDIA) via NVIDIA App ou nvidia.fr, mettez le jeu à jour via son lanceur, puis activez Neural Rendering directement dans les options graphiques du jeu.`,
    "missing-greyed":
      game === "hogwarts"
        ? "Dans Hogwarts Legacy, l'interrupteur Neural Rendering reste grisé tant que « Upscale Type » n'est pas réglé sur NVIDIA DLSS. Sélectionnez NVIDIA DLSS, appliquez, puis redémarrez le jeu."
        : `Vérifiez dans l'ordre : (1) le jeu figure bien parmi les 8 titres live, (2) la mise à jour est terminée, (3) votre pilote correspond au minimum requis (${gameData.driver} ; 621.24 WHQL+ recommandé), et (4) l'upscaler NVIDIA DLSS est actif dans le menu.`,
    "fps-drop":
      "C'est le comportement normal du rendu neuronal : il améliore l'éclairage et les matériaux mais consomme du temps GPU. Associez-le à DLSS Super Resolution (Équilibré ou Performance) et au Multi Frame Generation de votre RTX 50.",
    "laptop-igpu":
      "Sur PC portable RTX 50, Windows lance parfois le jeu sur le chipset graphique intégré. Ouvrez Paramètres Windows → Système → Écran → Graphiques, attribuez le jeu sur « Hautes performances (RTX 50) » ou activez le mode dGPU / MUX Switch.",
  };

  const progressPct = Math.round((checkedSteps.length / CHECKLIST_ITEMS.length) * 100);

  return (
    <section
      id="assistant"
      aria-labelledby="assistant-heading"
      className="my-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-emerald-400">
            Vérification rapide (30 secondes)
          </p>
          <h2 id="assistant-heading" className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            Vérifier votre PC et trouver le bon réglage DLSS 5
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Choisissez votre matériel et votre jeu : on vous donne la marche à suivre exacte.
        </p>
      </div>

      {/* Step 1: Hardware */}
      <div className="mt-6">
        <p className="text-xs font-semibold text-muted-foreground">
          1. Sur quoi jouez-vous actuellement ?
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {HARDWARE_OPTIONS.map((opt) => {
            const active = hardware === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setHardware(opt.id);
                  emitInteract("hardware", opt.id, { hardware: opt.id });
                }}
                className={`flex min-h-12 flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                  active
                    ? "border-emerald-400/60 bg-emerald-500/12 text-foreground"
                    : "border-white/10 bg-white/[0.02] text-foreground/85 [@media(hover:hover)]:hover:border-white/25"
                }`}
              >
                <span className="text-xs font-semibold leading-snug">{opt.label}</span>
                <span className="mt-0.5 text-xs text-muted-foreground">{opt.tag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Game */}
      <div className="mt-5">
        <p className="text-xs font-semibold text-muted-foreground">
          2. À quel jeu voulez-vous jouer avec DLSS 5 ?
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(Object.keys(GAME_OPTIONS) as GameChoice[]).map((key) => {
            const item = GAME_OPTIONS[key];
            const active = game === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setGame(key);
                  setCopyState({ status: "idle", game: null });
                  emitInteract("game", key, { game: key });
                }}
                className={`min-h-11 rounded-xl border px-3.5 text-xs font-semibold transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                  active
                    ? "border-blue-400/60 bg-blue-500/15 text-blue-200"
                    : "border-white/10 bg-white/[0.02] text-foreground/80 [@media(hover:hover)]:hover:border-white/25"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Symptom (only when RTX 50 + live game) */}
      {isLocalReady && (
        <div className="mt-5">
          <p className="text-xs font-semibold text-muted-foreground">
            3. Que se passe-t-il chez vous ?
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ISSUE_OPTIONS.map((opt) => {
              const active = issue === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setIssue(opt.id);
                    emitInteract("issue", opt.id);
                  }}
                  className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-semibold transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                    active
                      ? "border-amber-400/60 bg-amber-500/12 text-amber-200"
                      : "border-white/10 bg-white/[0.02] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Output Diagnostic Card */}
      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
        {isLocalReady ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-base font-bold text-foreground">
                    Bonne nouvelle : votre PC peut activer DLSS 5 dans {gameData.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {issueAdvice[issue]}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/15 bg-background px-3.5 text-xs font-semibold text-foreground transition-[transform,border-color] duration-150 touch-manipulation active:scale-[0.98] [@media(hover:hover)]:hover:border-blue-400"
                >
                  {isCopiedForGame ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Réglages copiés</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copier le chemin menu</span>
                    </>
                  )}
                </button>
                {isCopyErrorForGame && (
                  <p role="status" className="text-xs text-amber-300">
                    Copie bloquée par le navigateur — sélectionnez le chemin ci-dessous.
                  </p>
                )}
              </div>
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-black/30 p-3.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  Pilote minimum
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{gameData.driver}</dd>
              </div>
              <div className="rounded-xl bg-black/30 p-3.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  Où l&apos;activer dans le jeu
                </dt>
                <dd className="mt-1 text-sm font-semibold text-blue-300">{gameData.menu}</dd>
              </div>
              <div className="rounded-xl bg-black/30 p-3.5">
                <dt className="text-xs font-medium text-muted-foreground">
                  Touche avant / après
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-emerald-300">
                  {gameData.hotkey}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{gameData.note}</p>

            {/* Interactive verification checklist */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground/90">
                  <Sliders className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>4 points rapides à vérifier avant de lancer le jeu</span>
                </p>
                <span className="text-xs font-bold text-emerald-300 tabular-nums">
                  {checkedSteps.length}/{CHECKLIST_ITEMS.length} vérifiés ({progressPct}%)
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${checkedSteps.length / CHECKLIST_ITEMS.length})` }}
                />
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {CHECKLIST_ITEMS.map((step) => {
                  const done = checkedSteps.includes(step.id);
                  return (
                    <label
                      key={step.id}
                      className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                        done
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                          : "border-white/10 bg-white/[0.02] text-muted-foreground"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleStep(step.id)}
                        className="h-4 w-4 shrink-0 rounded accent-emerald-400"
                      />
                      <span>{step.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        ) : !gameData.live ? (
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-base font-bold text-foreground">
                {hardware === "rtx-50"
                  ? "Votre RTX 50 est prête, mais ce jeu n'a pas encore de patch DLSS 5 officiel"
                  : "Ce jeu n'a pas encore de patch DLSS 5 officiel (ni en local, ni sur GeForce NOW)"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {gameData.note}{" "}
                {hardware === "rtx-50" ? (
                  <>
                    Pour tester DLSS 5 dès aujourd&apos;hui sans frais supplémentaires, essayez{" "}
                    <strong>War Thunder</strong> ou <strong>Where Winds Meet</strong> (gratuits en
                    Free-to-Play) ou consultez la{" "}
                  </>
                ) : (
                  <>
                    Ne prenez pas d&apos;abonnement GeForce NOW ni de nouvelle carte uniquement pour ce
                    titre avant son patch officiel. Pour tester DLSS 5 aujourd&apos;hui en cloud, les 4
                    jeux live (<strong>NBA 2K27</strong>, <strong>Hogwarts Legacy</strong>,{" "}
                    <strong>War Thunder</strong> et <strong>Where Winds Meet</strong>) sont confirmés sur
                    GeForce NOW Ultimate — voir la{" "}
                  </>
                )}
                <Link href="/dlss-5-games" lang="en" className="text-blue-400 hover:underline">
                  liste complète des jeux DLSS 5 (en anglais)
                </Link>
                .
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start gap-3">
              <ShieldAlert
                className={`mt-0.5 h-5 w-5 shrink-0 ${isRtx40 ? "text-amber-400" : "text-red-400"}`}
                aria-hidden="true"
              />
              <div>
                <p className="text-base font-bold text-foreground">
                  {!gameData.gfnConfirmed
                    ? `${gameData.label} : DLSS 5 fonctionne uniquement sur PC RTX 50 / RTX Spark (pas sur GeForce NOW)`
                    : isConsoleOrMobile
                      ? "Pas de DLSS 5 natif sur console, Mac ou mobile — passez par le cloud GeForce NOW"
                      : isRtx40
                        ? "RTX 40 : l'option DLSS 5 n'est pas encore arrivée en local (prévue sans date)"
                        : "Pas de DLSS 5 en local sur cette carte — évitez les faux téléchargements"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {!gameData.gfnConfirmed
                    ? isConsoleOrMobile
                      ? `Une console (PS5, Xbox, Switch 2), un Mac ou un smartphone ne peut pas installer de carte graphique PC, et DLSS 5 dans ${gameData.label} n'est pas encore confirmé sur GeForce NOW Ultimate. Pour y jouer avec DLSS 5, il faut un PC Windows ou un PC portable gamer RTX 50. En cloud (21,99 €/mois), GeForce NOW Ultimate prend en charge 4 jeux confirmés (NBA 2K27, Hogwarts Legacy, War Thunder et Where Winds Meet).`
                      : `DLSS 5 dans ${gameData.label} n'est pas encore confirmé sur GeForce NOW Ultimate. Inutile donc de prendre un abonnement cloud uniquement pour ce titre ; en cloud (21,99 €/mois), GeForce NOW Ultimate couvre les 4 jeux de la liste NVIDIA (NBA 2K27, Hogwarts Legacy, War Thunder et Where Winds Meet).`
                    : isConsoleOrMobile
                      ? `Vous ne pouvez pas installer DLSS 5 (ni une carte RTX 50 de bureau) sur une console, un Mac ou un téléphone, et aucun APK Android officiel n'existe. Pour jouer à ${gameData.label} avec DLSS 5, passez par GeForce NOW Ultimate (21,99 €/mois, serveurs européens RTX 5080) : sur Mac ou mobile via l'application ou Safari ; si vous jouez sur PS5, Xbox ou Switch 2, il vous faudra un autre écran compatible (PC, Mac, Smart TV ou smartphone) et posséder la version PC du jeu. Pour jouer en local, il faut un PC portable gamer RTX 50 ou un PC Windows complet.`
                      : isRtx40
                        ? `NVIDIA prévoit d'ajouter DLSS 5 sur les RTX 40 après l'optimisation des RTX 50, sans date annoncée au 19 décembre 2026. Vos options DLSS 4.5 (Super Resolution, Ray Reconstruction, Frame Generation) restent disponibles. Pour tester DLSS 5 dans ${gameData.label} sans changer de carte, un mois de GeForce NOW Ultimate (21,99 €) suffit.`
                        : `Les fichiers « DLSS 5 Download », APK Android ou outils tiers (DLSS 5 Swapper / Manager) ne viennent pas de NVIDIA et exposent votre PC à des malwares ou à des sanctions anti-triche. Pour jouer à ${gameData.label} avec DLSS 5 sans changer de carte, la seule solution officielle est GeForce NOW Ultimate (21,99 €/mois, serveurs européens RTX 5080).`}
                  {isConsoleOrMobile && (
                    <>
                      {" "}
                      <Link href="/fr/dlss-5-ps5" className="text-blue-400 hover:underline">
                        Voir notre guide complet PS5, Xbox, Switch 2 &amp; Mac →
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {gameData.gfnConfirmed && (
                <a
                  href={gfnLink.href}
                  target="_blank"
                  rel={linkRel(gfnLink.isAffiliate)}
                  onClick={() => trackRetailerClick(gfnLink.id, "fr-setup-wizard", gfnLink.isAffiliate)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-4 py-2 text-xs font-semibold text-emerald-200 transition-[transform,border-color] duration-150 touch-manipulation active:scale-[0.98] sm:w-auto [@media(hover:hover)]:hover:border-emerald-400"
                >
                  <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Essayer {gameData.label} via GeForce NOW Ultimate (21,99 €/mois)</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
              {hardwareLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel={linkRel(link.isAffiliate)}
                  onClick={() => trackRetailerClick(link.id, "fr-setup-wizard", link.isAffiliate)}
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs transition-[transform,border-color,color] duration-150 touch-manipulation active:scale-[0.98] sm:w-auto [@media(hover:hover)]:hover:border-blue-400 ${
                    index === 0
                      ? "border-white/15 bg-background font-semibold text-foreground"
                      : "border-white/10 bg-white/[0.02] font-medium text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
                  }`}
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              Info : les liens Amazon.fr sont des liens affiliés — nous pouvons recevoir une petite commission sans surcoût pour vous.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
