import type { Metadata } from "next";
import SiteDocument, { metadata as siteMetadata } from "@/components/SiteDocument";
import { OG_IMAGE_ES } from "@/lib/og-image";

export const metadata: Metadata = {
  ...siteMetadata,
  openGraph: { images: [OG_IMAGE_ES] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
