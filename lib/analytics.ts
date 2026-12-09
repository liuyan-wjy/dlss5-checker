export type AnalyticsProps = Record<string, string>;

type PlausibleFn = ((event: string, options?: { props?: AnalyticsProps }) => void) & {
  q?: unknown[];
};

type PvuvFn = ((command: string, ...args: unknown[]) => void) & {
  q?: unknown[];
};

declare global {
  interface Window {
    plausible?: PlausibleFn;
    pvuv?: PvuvFn;
  }
}

/**
 * Dual-emits a non-PII custom goal event to both Plausible and pvuv.ai.
 * Safe no-op during static export / SSR and if either script is blocked.
 */
export function trackAnalyticsEvent(
  plausibleName: string,
  pvuvName: string,
  props?: AnalyticsProps,
): void {
  if (typeof window === "undefined") return;
  const hasProps = Boolean(props && Object.keys(props).length > 0);

  try {
    if (typeof window.plausible === "function") {
      if (hasProps) {
        window.plausible(plausibleName, { props });
      } else {
        window.plausible(plausibleName);
      }
    }
  } catch {
    // Never let analytics failures interfere with user interactions.
  }

  try {
    if (typeof window.pvuv === "function") {
      if (hasProps) {
        window.pvuv("event", pvuvName, props);
      } else {
        window.pvuv("event", pvuvName);
      }
    }
  } catch {
    // Never let analytics failures interfere with user interactions.
  }
}
