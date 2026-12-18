import type { Metadata } from "next";
import RootHtmlShell from "@/components/layout/RootHtmlShell";
import { BASE_URL, buildAlternates, sharedIcons, sharedRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "IPTV Suisse | Meilleur Abonnement IPTV dès 11.99 CHF — TV Suisse",
    template: "%s | TV Suisse",
  },
  description:
    "IPTV Suisse Premium : 30 000+ chaînes TV en direct et 90 000+ films & séries. HD sans coupure, activation immédiate. Dès 11.99 CHF/mois.",
  keywords: [
    "IPTV Suisse", "abonnement IPTV Suisse", "meilleur IPTV Suisse",
    "IPTV Suisse pas cher", "IPTV Suisse HD", "IPTV Genève",
    "IPTV Lausanne", "IPTV Fribourg", "IPTV Neuchâtel",
    "IPTV Suisse romande", "TV Suisse", "IPTV sans coupure",
  ],
  authors: [{ name: "TV Suisse", url: BASE_URL }],
  creator: "TV Suisse",
  publisher: "TV Suisse",
  metadataBase: new URL(BASE_URL),
  alternates: buildAlternates("/fr/", "/", "/fr/"),
  openGraph: {
    type: "website",
    locale: "fr_CH",
    alternateLocale: "de_CH",
    url: `${BASE_URL}/fr/`,
    siteName: "TV Suisse IPTV",
    title: "IPTV Suisse — Abonnement IPTV Premium | 30 000+ Chaînes HD",
    description:
      "30 000+ chaînes TV en direct, 90 000+ films & séries. HD sans coupure. Dès 11.99 CHF/mois. Activation immédiate via WhatsApp.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TV Suisse — Service IPTV Premium",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPTV Suisse — Abonnement IPTV Premium | TV Suisse",
    description:
      "30 000+ chaînes TV en direct, 90 000+ VOD. HD sans coupure. Dès 11.99 CHF/mois.",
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

export default function FrRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootHtmlShell lang="fr">{children}</RootHtmlShell>;
}
