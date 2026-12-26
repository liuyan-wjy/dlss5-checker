"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  Cpu,
  ExternalLink,
  Gamepad2,
  Laptop,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  getGeForceNowLink,
  getGpuRetailerLinks,
  linkRel,
  trackRetailerClick,
} from "@/lib/affiliates";
import { trackAnalyticsEvent } from "@/lib/analytics";

type CurrentSetupId =
  | "rtx-50"
  | "rtx-40"
  | "rtx-30-old"
  | "amd-intel"
  | "console"
  | "mac-mobile";

type ResolutionId = "1080p" | "1440p" | "4k";

const GFN_MONTHLY_USD = 19.99;

const CURRENT_SETUPS: Array<{
  id: CurrentSetupId;
  label: string;
  shortHint: string;
  defaultTradeIn: number;
  icon: "cpu" | "sparkles" | "monitor" | "gamepad" | "laptop" | "phone";
}> = [
  { id: "rtx-30-old", label: "RTX 30 / 20 / GTX", shortHint: "Needs cloud or upgrade", defaultTradeIn: 150, icon: "cpu" },
  { id: "rtx-40", label: "RTX 40 Series", shortHint: "Coming later (no date)", defaultTradeIn: 250, icon: "sparkles" },
  { id: "amd-intel", label: "AMD / Intel GPU", shortHint: "Needs cloud or RTX 50", defaultTradeIn: 150, icon: "monitor" },
  { id: "console", label: "PS5 / Xbox / Switch 2", shortHint: "Stream on another screen", defaultTradeIn: 0, icon: "gamepad" },
  { id: "mac-mobile", label: "Mac / Phone / Handheld", shortHint: "Stream via app or browser", defaultTradeIn: 0, icon: "phone" },
  { id: "rtx-50", label: "RTX 50 / RTX Spark", shortHint: "Ready to play now", defaultTradeIn: 0, icon: "laptop" },
];

const RESOLUTION_TARGETS: Record<
  ResolutionId,
  {
    label: string;
    detail: string;
    primaryGpu: { id: string; name: string; shortName: string; vram: string; msrp: number; note: string };
    stepUpGpu: { id: string; name: string; shortName: string; vram: string; msrp: number };
    laptopTarget: { id: string; name: string; shortName: string; vram: string };
  }
> = {
  "1080p": {
    label: "1080p",
    detail: "Budget local pick",
    primaryGpu: {
      id: "rtx-5060",
      name: "NVIDIA GeForce RTX 5060",
      shortName: "RTX 5060",
      vram: "8GB",
      msrp: 299,
      note: "Most affordable mainstream card for 1080p; the RTX 5050 ($249 launch price) is the absolute floor if you turn Super Resolution higher.",
    },
    stepUpGpu: {
      id: "rtx-5060-ti",
      name: "NVIDIA GeForce RTX 5060 Ti",
      shortName: "RTX 5060 Ti (16GB)",
      vram: "16GB",
      msrp: 429,
    },
    laptopTarget: {
      id: "rtx-5060-laptop",
      name: "NVIDIA GeForce RTX 5060 Laptop GPU",
      shortName: "RTX 5060 Laptop",
      vram: "8GB",
    },
  },
  "1440p": {
    label: "1440p",
    detail: "Sweet spot for VRAM",
    primaryGpu: {
      id: "rtx-5070",
      name: "NVIDIA GeForce RTX 5070",
      shortName: "RTX 5070",
      vram: "12GB",
      msrp: 549,
      note: "Lowest card to stay above 60 FPS (66 FPS avg) in GameGPU's heavy September NBA 2K27 max ray-tracing test.",
    },
    stepUpGpu: {
      id: "rtx-5060-ti",
      name: "NVIDIA GeForce RTX 5060 Ti",
      shortName: "RTX 5060 Ti (16GB)",
      vram: "16GB",
      msrp: 429,
    },
    laptopTarget: {
      id: "rtx-5070-laptop",
      name: "NVIDIA GeForce RTX 5070 Laptop GPU",
      shortName: "RTX 5070 Laptop",
      vram: "8GB/12GB",
    },
  },
  "4k": {
    label: "4K",
    detail: "High RT + Neural Rendering",
    primaryGpu: {
      id: "rtx-5070-ti",
      name: "NVIDIA GeForce RTX 5070 Ti",
      shortName: "RTX 5070 Ti",
      vram: "16GB",
      msrp: 749,
      note: "16GB VRAM gives you breathing room for 4K ray tracing + Neural Rendering; step up to the RTX 5080 ($999) or 5090 ($1,999) for maxed settings.",
    },
    stepUpGpu: {
      id: "rtx-5080",
      name: "NVIDIA GeForce RTX 5080",
      shortName: "RTX 5080",
      vram: "16GB",
      msrp: 999,
    },
    laptopTarget: {
      id: "rtx-5080-laptop",
      name: "NVIDIA GeForce RTX 5080 Laptop GPU",
      shortName: "RTX 5080 Laptop",
      vram: "16GB",
    },
  },
};

const MONTH_PRESETS = [3, 12, 24, 36] as const;
const TRADE_IN_PRESETS = [0, 150, 250, 400] as const;

function SetupIcon({ kind }: { kind: "cpu" | "sparkles" | "monitor" | "gamepad" | "laptop" | "phone" }) {
  const cls = "h-4 w-4 shrink-0";
  switch (kind) {
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "monitor":
      return <Monitor className={cls} aria-hidden="true" />;
    case "gamepad":
      return <Gamepad2 className={cls} aria-hidden="true" />;
    case "laptop":
      return <Laptop className={cls} aria-hidden="true" />;
    case "phone":
      return <Smartphone className={cls} aria-hidden="true" />;
    default:
      return <Cpu className={cls} aria-hidden="true" />;
  }
}

function formatUsd(amount: number): string {
  return amount % 1 === 0
    ? `$${amount.toLocaleString("en-US")}`
    : `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function Dlss5CostCalculator() {
  const [setup, setSetup] = useState<CurrentSetupId>("rtx-30-old");
  const [resolution, setResolution] = useState<ResolutionId>("1440p");
  const [months, setMonths] = useState<number>(12);
  const [tradeIn, setTradeIn] = useState<number>(0);

  const resConfig = RESOLUTION_TARGETS[resolution];
  const gpu = resConfig.primaryGpu;
  const gfnLink = getGeForceNowLink("en");
  const primaryRetailLinks = getGpuRetailerLinks({ id: gpu.id, name: gpu.name }, "en");
  const altRetailLinks = getGpuRetailerLinks(
    { id: resConfig.stepUpGpu.id, name: resConfig.stepUpGpu.name },
    "en",
  );

  const alreadySupported = setup === "rtx-50";
  const isRtx40 = setup === "rtx-40";
  const requiresFullSystem = setup === "console" || setup === "mac-mobile";
  const effectiveTradeIn = requiresFullSystem || alreadySupported ? 0 : tradeIn;
  const signedNetGpuCost = gpu.msrp - effectiveTradeIn;
  const netGpuCost = Math.max(0, signedNetGpuCost);
  const tradeInSurplus = signedNetGpuCost < 0 ? Math.abs(signedNetGpuCost) : 0;
  const cloudTotal = Number((months * GFN_MONTHLY_USD).toFixed(2));
  const breakEvenMonths = signedNetGpuCost > 0 ? Math.ceil(signedNetGpuCost / GFN_MONTHLY_USD) : 0;
  const cloudCheaper = !alreadySupported && !requiresFullSystem && cloudTotal < signedNetGpuCost;
  const savings = Number(Math.abs(signedNetGpuCost - cloudTotal).toFixed(2));
  const laptopTarget = resConfig.laptopTarget;
  const laptopFallbackLinks = getGpuRetailerLinks(
    { id: laptopTarget.id, name: laptopTarget.name },
    "en",
  );

  function notifyInteract(
    action: string,
    value: string,
    nextState?: { setup?: CurrentSetupId; resolution?: ResolutionId },
  ) {
    trackAnalyticsEvent("Price Calculator", "price_calculator_interact", {
      action,
      value,
      setup: nextState?.setup ?? setup,
      resolution: nextState?.resolution ?? resolution,
    });
  }

  function handleSetupChange(next: CurrentSetupId) {
    setSetup(next);
    if (next === "console" || next === "mac-mobile" || next === "rtx-50") {
      setTradeIn(0);
    }
    notifyInteract("setup", next, { setup: next });
  }

  function handleResolutionChange(next: ResolutionId) {
    setResolution(next);
    notifyInteract("resolution", next, { resolution: next });
  }

  function handleMonthsChange(next: number) {
    setMonths(next);
    notifyInteract("months", String(next));
  }

  function handleTradeInChange(next: number) {
    setTradeIn(next);
    notifyInteract("trade_in", String(next));
  }

  // SVG chart coordinates (viewBox 0 0 560 230) — generous font size for mobile legibility
  const chartLeft = 58;
  const chartRight = 540;
  const chartTop = 26;
  const chartBottom = 188;
  const chartW = chartRight - chartLeft;
  const chartH = chartBottom - chartTop;
  const maxMonths = 36;
  const maxY = Math.max(800, Math.ceil((Math.max(netGpuCost, maxMonths * GFN_MONTHLY_USD) + 80) / 100) * 100);

  const xForMonth = (m: number) => chartLeft + (m / maxMonths) * chartW;
  const yForCost = (c: number) => chartBottom - (Math.min(c, maxY) / maxY) * chartH;

  const selectedX = xForMonth(months);
  const cloudSelectedY = yForCost(cloudTotal);
  const gpuLineY = yForCost(netGpuCost);
  const cloudEndY = yForCost(maxMonths * GFN_MONTHLY_USD);
  const breakEvenInRange = breakEvenMonths >= 1 && breakEvenMonths <= maxMonths;
  const breakEvenX = breakEvenInRange ? xForMonth(breakEvenMonths) : 0;
  const breakEvenLabelX = Math.min(chartRight - 72, Math.max(chartLeft + 72, breakEvenX));
  const breakEvenLabelY = Math.max(chartTop + 6, gpuLineY - 26);

  let verdictTitle = "";
  let verdictBody = "";
  if (alreadySupported) {
    verdictTitle = "$0 to spend — your RTX 50 or RTX Spark PC already runs DLSS 5";
    verdictBody =
      "You don't need to buy anything from NVIDIA. Update to Game Ready Driver 621.24 WHQL or newer and turn on Neural Rendering inside a supported game: all 8 live games on RTX 50, or the 4 NVIDIA confirms on RTX Spark (War Thunder and Where Winds Meet are free to play on both).";
  } else if (requiresFullSystem) {
    verdictTitle = `Stream in the cloud (${formatUsd(cloudTotal)} for ${months} mo) — or budget for an ${laptopTarget.shortName} / full RTX 50 PC`;
    verdictBody =
      setup === "console"
        ? `You can't install a desktop GPU inside a PS5, Xbox, or Switch 2, and DLSS 5 doesn't run on consoles. To try it without buying a gaming PC, stream the PC version of one of the 4 games NVIDIA has confirmed there (NBA 2K27, Hogwarts Legacy, War Thunder, or Where Winds Meet) with GeForce NOW Ultimate ($19.99/mo, 100 hrs/mo cap) on another screen (laptop, Mac, Smart TV, or phone). For native ${resConfig.label} play, look at an ${laptopTarget.shortName} (${laptopTarget.vram} VRAM) or a full RTX 50 desktop build.`
        : `You can't drop a standalone desktop card into a Mac, phone, or handheld. GeForce NOW Ultimate ($19.99/mo, 100 hrs/mo cap) lets you stream 4 confirmed DLSS 5 games (NBA 2K27, Hogwarts Legacy, War Thunder, and Where Winds Meet) directly in the app or browser. For local ${resConfig.label} play without streaming limits, you'll need a complete ${laptopTarget.shortName} (${laptopTarget.vram} VRAM) or a full Windows RTX 50 desktop.`;
  } else if (isRtx40) {
    verdictTitle = `Hold onto your RTX 40 ($0) — or sample DLSS 5 on GeForce NOW for ${formatUsd(cloudTotal)} (${months} mo)`;
    verdictBody =
      tradeInSurplus > 0
        ? `Even if selling your old card covers the ${gpu.shortName} (${formatUsd(gpu.msrp)} launch price) with ${formatUsd(tradeInSurplus)} left over, there's no rush to downgrade from an RTX 40 card when NVIDIA plans to add RTX 40 support later (no date yet). Try 1–3 months of GeForce NOW Ultimate ($19.99–$59.97) to test 4 confirmed DLSS 5 games first.`
        : `NVIDIA plans to bring DLSS 5 to RTX 40 cards after RTX 50 tuning, though there's no public date yet. Paying $19.99/mo for 1–3 months ($19.99–$59.97) lets you try 4 confirmed DLSS 5 games (NBA 2K27, Hogwarts Legacy, War Thunder, Where Winds Meet) today instead of spending ${formatUsd(netGpuCost)} out of pocket on an ${gpu.shortName}.`;
  } else if (cloudCheaper) {
    verdictTitle = `GeForce NOW Ultimate saves you ${formatUsd(savings)} over ${months} month${months === 1 ? "" : "s"}`;
    verdictBody = `At $19.99/mo, cloud streaming totals ${formatUsd(cloudTotal)} over ${months} month${months === 1 ? "" : "s"} (100 hrs/mo playtime cap; covers 4 confirmed DLSS 5 games) — less than ${formatUsd(netGpuCost)} for an ${gpu.shortName} (${formatUsd(gpu.msrp)} launch price${effectiveTradeIn > 0 ? ` minus $${effectiveTradeIn} estimated resale` : ""}) in your existing Windows PC. Buying the card pays for itself in Month ${breakEvenMonths}.`;
  } else if (tradeInSurplus > 0) {
    verdictTitle = `Selling your old card covers the ${gpu.shortName} — you come out ${formatUsd(savings)} ahead of ${months} mo in the cloud`;
    verdictBody = `Your $${effectiveTradeIn} resale estimate covers the ${formatUsd(gpu.msrp)} ${gpu.shortName} launch price with ${formatUsd(tradeInSurplus)} cash left over, while skipping ${formatUsd(cloudTotal)} in GeForce NOW fees over ${months} month${months === 1 ? "" : "s"}. Playing locally also removes the 100-hour monthly cap, eliminates streaming latency/compression, and keeps your full local PC library.`;
  } else {
    verdictTitle = `Buying an ${gpu.shortName} beats cloud streaming over ${months} months by ${formatUsd(savings)}`;
    verdictBody = `If you already own a compatible Windows PC, ${months} months of GeForce NOW Ultimate adds up to ${formatUsd(cloudTotal)} — more than the ${formatUsd(netGpuCost)} net cost of an ${gpu.shortName}${breakEvenMonths > 0 ? ` (pays for itself in Month ${breakEvenMonths})` : ""}. Running locally also removes the 100-hour monthly cap and avoids cloud streaming latency and compression.`;
  }

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="my-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-emerald-400">
            Cost Calculator
          </p>
          <h2 id="calculator-heading" className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            Cloud vs. RTX 50: What Will DLSS 5 Actually Cost You?
          </h2>
        </div>
        <p className="text-xs text-muted-foreground tabular-nums">
          Software: $0 · Cloud: $19.99/mo · Cards: Official US launch prices
        </p>
      </div>

      {/* Step 1: Current hardware */}
      <div className="mt-6">
        <p className="text-xs font-semibold text-muted-foreground">
          1. What do you game on right now?
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CURRENT_SETUPS.map((item) => {
            const active = setup === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSetupChange(item.id)}
                className={`flex min-h-12 flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                  active
                    ? "border-emerald-400/60 bg-emerald-500/12 text-foreground"
                    : "border-white/10 bg-white/[0.02] text-foreground/85 [@media(hover:hover)]:hover:border-white/25 [@media(hover:hover)]:hover:bg-white/[0.05]"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
                  <SetupIcon kind={item.icon} />
                  <span>{item.label}</span>
                </span>
                <span className="mt-0.5 text-xs text-muted-foreground">{item.shortHint}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2 & 3: Resolution + Months + Trade-in */}
      {!alreadySupported && (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">
              2. What resolution do you want to play at?
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(["1080p", "1440p", "4k"] as const).map((res) => {
                const active = resolution === res;
                return (
                  <button
                    key={res}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleResolutionChange(res)}
                    className={`flex min-h-12 flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                      active
                        ? "border-blue-400/60 bg-blue-500/12 text-foreground"
                        : "border-white/10 bg-white/[0.02] text-foreground/80 [@media(hover:hover)]:hover:border-white/25"
                    }`}
                  >
                    <span className="text-sm font-bold tabular-nums">{RESOLUTION_TARGETS[res].label}</span>
                    <span className="text-xs text-muted-foreground">
                      {requiresFullSystem
                        ? RESOLUTION_TARGETS[res].laptopTarget.shortName
                        : RESOLUTION_TARGETS[res].primaryGpu.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {setup !== "console" && setup !== "mac-mobile" && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  Selling your old card? Subtract what you expect to get (optional)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TRADE_IN_PRESETS.map((val) => {
                    const active = tradeIn === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleTradeInChange(val)}
                        className={`min-h-11 rounded-lg border px-3.5 text-xs font-semibold tabular-nums transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                          active
                            ? "border-blue-400/60 bg-blue-500/15 text-blue-200"
                            : "border-white/10 bg-white/[0.02] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
                        }`}
                      >
                        {val === 0 ? "Keep it ($0)" : `-$${val}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="dlss5-months-slider"
                className="text-xs font-semibold text-muted-foreground"
              >
                3. How long do you plan to play?
              </label>
              <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-sm font-bold text-foreground tabular-nums">
                {months} {months === 1 ? "month" : "months"}
              </span>
            </div>
            <input
              id="dlss5-months-slider"
              type="range"
              min={1}
              max={36}
              step={1}
              value={months}
              onChange={(e) => handleMonthsChange(Number(e.target.value))}
              className="-mt-1.5 -mb-[18px] h-11 w-full cursor-pointer appearance-none bg-transparent bg-[linear-gradient(rgba(255,255,255,0.1),rgba(255,255,255,0.1))] bg-[length:100%_8px] bg-center bg-no-repeat accent-emerald-400"
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MONTH_PRESETS.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={months === m}
                  onClick={() => handleMonthsChange(m)}
                  className={`min-h-11 flex-1 rounded-lg border px-2 text-xs font-semibold tabular-nums transition-[transform,background-color,border-color] duration-150 touch-manipulation active:scale-[0.98] ${
                    months === m
                      ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                      : "border-white/10 bg-white/[0.02] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
                  }`}
                >
                  {m} mo
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Result summary cards */}
      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold leading-snug text-foreground">{verdictTitle}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{verdictBody}</p>
          </div>
        </div>

        {!alreadySupported && (
          <>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white/[0.03] p-3.5">
                <p className="text-xs text-muted-foreground">DLSS 5 software</p>
                <p className="mt-1 text-2xl font-extrabold text-emerald-400 tabular-nums">$0</p>
                <p className="mt-1 text-xs text-muted-foreground">Free inside NVIDIA Game Ready drivers</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3.5">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Cloud className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>GeForce NOW Ultimate ({months} mo)</span>
                </p>
                <p className="mt-1 text-2xl font-extrabold text-foreground tabular-nums">
                  {formatUsd(cloudTotal)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  $19.99/mo · RTX 5080 cloud PCs · 100 hrs/mo cap
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3.5">
                <p className="text-xs text-muted-foreground">
                  {requiresFullSystem
                    ? `Local PC / laptop pick (${resConfig.label})`
                    : `${gpu.shortName} (${gpu.vram}) ${effectiveTradeIn > 0 ? "after resale" : "launch price"}`}
                </p>
                {requiresFullSystem ? (
                  <>
                    <p className="mt-1 text-xl font-extrabold text-blue-300">
                      {laptopTarget.shortName}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {laptopTarget.vram} VRAM laptop · or desktop {gpu.shortName} ({formatUsd(gpu.msrp)} card) + PC
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-2xl font-extrabold text-blue-300 tabular-nums">
                      {formatUsd(netGpuCost)}
                      {tradeInSurplus > 0 && (
                        <span className="ml-1.5 text-xs font-semibold text-emerald-300">
                          +{formatUsd(tradeInSurplus)} left
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                      {tradeInSurplus > 0 || netGpuCost === 0
                        ? "Pays for itself immediately vs. cloud"
                        : `Pays for itself in Month ${breakEvenMonths}`}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Bespoke SVG Break-Even Curve (shown for PC upgraders; non-PC setups show cloud-vs-system guidance instead of misleading GPU-only break-even) */}
            {!requiresFullSystem && (
            <figure className="mt-5 rounded-xl bg-black/35 p-2.5 sm:p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground/90">
                  Total cost over time (Months 1–36)
                </span>
                <span className="flex flex-wrap items-center gap-3 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    GeForce NOW Ultimate
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-400" />
                    {gpu.shortName} ({tradeInSurplus > 0 ? `$0 · +${formatUsd(tradeInSurplus)} left` : formatUsd(netGpuCost)})
                  </span>
                </span>
              </div>
              <svg
                viewBox="0 0 560 230"
                className="h-auto w-full"
                role="img"
                aria-label={
                  tradeInSurplus > 0
                    ? `Cost chart comparing GeForce NOW Ultimate ($19.99 per month, reaching ${formatUsd(cloudTotal)} at month ${months}) against an ${gpu.shortName} covered in full by your $${effectiveTradeIn} resale estimate with ${formatUsd(tradeInSurplus)} left over.`
                    : `Cost chart comparing GeForce NOW Ultimate ($19.99 per month, reaching ${formatUsd(cloudTotal)} at month ${months}) against an ${gpu.shortName} net cost of ${formatUsd(netGpuCost)}. Buying the card pays for itself in month ${breakEvenMonths}.`
                }
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const val = Math.round(maxY * ratio);
                  const y = yForCost(val);
                  return (
                    <g key={ratio}>
                      <line
                        x1={chartLeft}
                        y1={y}
                        x2={chartRight}
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="1"
                      />
                      <text
                        x={chartLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="rgba(255,255,255,0.68)"
                        fontSize="13"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        ${val}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis ticks */}
                {[0, 6, 12, 18, 24, 30, 36].map((m) => {
                  const x = xForMonth(m);
                  return (
                    <text
                      key={m}
                      x={x}
                      y={chartBottom + 22}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.68)"
                      fontSize="13"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {m}m
                    </text>
                  );
                })}

                {/* Selected month vertical guide */}
                <line
                  x1={selectedX}
                  y1={chartTop}
                  x2={selectedX}
                  y2={chartBottom}
                  stroke="rgba(255,255,255,0.22)"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />

                {/* GPU flat net cost line */}
                <line
                  x1={chartLeft}
                  y1={gpuLineY}
                  x2={chartRight}
                  y2={gpuLineY}
                  stroke="#60a5fa"
                  strokeDasharray="6 4"
                  strokeWidth="2.5"
                />

                {/* Cloud cumulative cost line */}
                <line
                  x1={chartLeft}
                  y1={chartBottom}
                  x2={chartRight}
                  y2={cloudEndY}
                  stroke="#34d399"
                  strokeWidth="2.8"
                />

                {/* Break-even intersection marker with dark pill backing for contrast */}
                {breakEvenInRange && (
                  <g>
                    <circle
                      cx={breakEvenX}
                      cy={gpuLineY}
                      r="6"
                      fill="#fbbf24"
                      stroke="#0a0a0a"
                      strokeWidth="2"
                    />
                    <rect
                      x={breakEvenLabelX - 66}
                      y={breakEvenLabelY - 12}
                      width="132"
                      height="22"
                      rx="6"
                      fill="rgba(10,12,14,0.92)"
                      stroke="rgba(251,191,36,0.45)"
                      strokeWidth="1"
                    />
                    <text
                      x={breakEvenLabelX}
                      y={breakEvenLabelY + 3}
                      textAnchor="middle"
                      fill="#fde68a"
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      Break-even: Mo {breakEvenMonths}
                    </text>
                  </g>
                )}

                {/* Selected month marker on cloud curve */}
                <circle
                  cx={selectedX}
                  cy={cloudSelectedY}
                  r="5.5"
                  fill="#34d399"
                  stroke="#0a0a0a"
                  strokeWidth="2"
                />
              </svg>
              <figcaption className="mt-1.5 text-xs text-muted-foreground">
                {gpu.note} Based on NVIDIA&apos;s official US launch prices — live store prices vary.
              </figcaption>
            </figure>
            )}

            {/* Actionable retailer + cloud CTAs */}
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={gfnLink.href}
                target="_blank"
                rel={linkRel(gfnLink.isAffiliate)}
                onClick={() => trackRetailerClick(gfnLink.id, "dlss5-price-calculator", gfnLink.isAffiliate)}
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-4 py-2 text-xs font-semibold text-emerald-200 transition-[transform,border-color] duration-150 touch-manipulation active:scale-[0.98] sm:w-auto [@media(hover:hover)]:hover:border-emerald-400"
              >
                <span>Try GeForce NOW Ultimate ($19.99/mo)</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              {(requiresFullSystem ? laptopFallbackLinks : primaryRetailLinks).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel={linkRel(item.isAffiliate)}
                  onClick={() => trackRetailerClick(item.id, "dlss5-price-calculator", item.isAffiliate)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-background px-4 py-2 text-xs font-semibold text-foreground transition-[transform,border-color] duration-150 touch-manipulation active:scale-[0.98] sm:w-auto [@media(hover:hover)]:hover:border-blue-400"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
              {!requiresFullSystem && altRetailLinks[0] && (
                <a
                  href={altRetailLinks[0].href}
                  target="_blank"
                  rel={linkRel(altRetailLinks[0].isAffiliate)}
                  onClick={() =>
                    trackRetailerClick(
                      altRetailLinks[0].id,
                      "dlss5-price-calculator-alt",
                      altRetailLinks[0].isAffiliate,
                    )
                  }
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-medium text-muted-foreground transition-[transform,border-color,color] duration-150 touch-manipulation active:scale-[0.98] sm:w-auto [@media(hover:hover)]:hover:border-blue-400 [@media(hover:hover)]:hover:text-foreground"
                >
                  <span>Compare {resConfig.stepUpGpu.shortName}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              Note: Amazon links are affiliate links — we may earn a small commission at no extra cost to you. Want model-by-model VRAM picks? See our{" "}
              <Link href="/dlss-5-rtx-50-series" className="text-blue-400 hover:underline">
                RTX 50 Series buyer guide
              </Link>
              .
            </p>
          </>
        )}

        {alreadySupported && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/dlss-5-download"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-500 px-4 text-xs font-bold text-black transition-transform active:scale-[0.98] [@media(hover:hover)]:hover:bg-emerald-400"
            >
              See how to turn on DLSS 5 →
            </Link>
            <Link
              href="/dlss-5-games"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 bg-background px-4 text-xs font-semibold text-foreground transition-colors [@media(hover:hover)]:hover:border-blue-400"
            >
              Browse the 8 live games (2 are free)
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
