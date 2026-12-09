"use client";

import { SUPPORT_URL } from "@/lib/support";
import { trackAnalyticsEvent } from "@/lib/analytics";

/** Outbound link to the tip jar; reports which placement was clicked. */
export default function SupportLink({
  placement,
  className,
  children,
}: {
  placement: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={SUPPORT_URL}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => trackAnalyticsEvent("Support click", "support_click", { placement })}
    >
      {children}
    </a>
  );
}
