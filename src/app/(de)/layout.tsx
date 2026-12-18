import type { Metadata } from "next";
import RootHtmlShell from "@/components/layout/RootHtmlShell";
import { BASE_URL, buildAlternates, sharedIcons, sharedRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "IPTV Schweiz | Premium IPTV-Abo ab 11.99 CHF — TV Suisse",
    template: "%s | TV Suisse",
  },
  description:
    "IPTV Schweiz Premium: 30 000+ Live-TV-Sender und 90 000+ Filme & Serien. HD ohne Unterbrechung, sofortige Aktivierung. Ab 11.99 CHF/Monat.",
  keywords: [
    "IPTV", "IPTV Schweiz", "IPTV Abo Schweiz", "bestes IPTV Schweiz",
    "IPTV Schweiz günstig", "IPTV Schweiz HD", "IPTV Abonnement",
    "Schweizer Sender IPTV", "IPTV Zürich", "IPTV Bern", "IPTV Basel",
    "IPTV ohne Unterbrechung", "TV Suisse", "Smart IPTV Schweiz",
  ],
  authors: [{ name: "TV Suisse", url: BASE_URL }],
  creator: "TV Suisse",
  publisher: "TV Suisse",
  metadataBase: new URL(BASE_URL),
  alternates: buildAlternates("/", "/", "/fr/"),
  openGraph: {
    type: "website",
    locale: "de_CH",
    alternateLocale: "fr_CH",
    url: `${BASE_URL}/`,
    siteName: "TV Suisse IPTV",
    title: "IPTV Schweiz — Premium IPTV-Abonnement | 30 000+ Sender HD",
    description:
      "30 000+ Live-TV-Sender, 90 000+ Filme & Serien. HD ohne Unterbrechung. Ab 11.99 CHF/Monat. Sofortige Aktivierung via WhatsApp.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TV Suisse — Premium IPTV Dienst",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPTV Schweiz — Premium IPTV-Abonnement | TV Suisse",
    description:
      "30 000+ Live-TV-Sender, 90 000+ VOD. HD ohne Unterbrechung. Ab 11.99 CHF/Monat.",
    images: ["/og-image.png"],
    creator: "@TVSuisseIPTV",
  },
  robots: sharedRobots,
  icons: sharedIcons,
  verification: {
    google: "google5f0cc2c6c7874bec",
  },
  category: "technology",
};

export default function DeRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootHtmlShell lang="de">{children}</RootHtmlShell>;
}
