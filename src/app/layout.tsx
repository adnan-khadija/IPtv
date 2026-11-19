import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: {
    default: "IPTV Schweiz | Premium IPTV-Abo ab 11.99 CHF — TV Suisse",
    template: "%s | TV Suisse",
  },
  description:
    "IPTV Schweiz Premium: 30 000+ Live-TV-Sender und 90 000+ Filme & Serien. HD/4K ohne Unterbrechung, sofortige Aktivierung. Ab 11.99 CHF/Monat.",
  keywords: [
    "IPTV", "IPTV Schweiz", "IPTV Abo Schweiz", "bestes IPTV Schweiz",
    "IPTV Schweiz günstig", "IPTV Schweiz 4K", "IPTV Abonnement",
    "Schweizer Sender IPTV", "IPTV Zürich", "IPTV Bern", "IPTV Basel",
    "IPTV ohne Unterbrechung", "TV Suisse", "Smart IPTV Schweiz",
    "IPTV Suisse", "meilleur IPTV Suisse", "abonnement IPTV Suisse",
  ],
  authors: [{ name: "TV Suisse", url: BASE_URL }],
  creator: "TV Suisse",
  publisher: "TV Suisse",
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: BASE_URL,
    languages: {
      "de-CH": BASE_URL,
      "fr-CH": `${BASE_URL}/fr`,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_CH",
    alternateLocale: "fr_CH",
    url: BASE_URL,
    siteName: "TV Suisse IPTV",
    title: "IPTV Schweiz — Premium IPTV-Abonnement | 30 000+ Sender HD",
    description:
      "30 000+ Live-TV-Sender, 90 000+ Filme & Serien. HD/4K ohne Unterbrechung. Ab 11.99 CHF/Monat. Sofortige Aktivierung via WhatsApp.",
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
    description: "30 000+ Live-TV-Sender, 90 000+ VOD. HD/4K ohne Unterbrechung. Ab 11.99 CHF/Monat.",
    images: ["/og-image.png"],
    creator: "@TVSuisseIPTV",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/favicon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  verification: {
    google: "google5f0cc2c6c7874bec",
  },
  category: "technology",
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "TV Suisse",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["German", "French", "Italian"],
        contactOption: "TollFree",
        areaServed: "CH",
      },
      areaServed: "CH",
      sameAs: [
        "https://www.facebook.com/tvsuisse",
        "https://www.instagram.com/tvsuisse",
        "https://www.instagram.com/streamvault911/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "TV Suisse — IPTV Schweiz Premium",
      description: "Premium IPTV Dienst mit über 30 000 Sendern und 90 000+ VOD. Ab 11.99 CHF/Monat.",
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: ["de-CH", "fr-CH", "it-CH"],
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/channels?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        {/* Google Analytics — remplacer G-XXXXXXXXXX par votre vrai ID */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
