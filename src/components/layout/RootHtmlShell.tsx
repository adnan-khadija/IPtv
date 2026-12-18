import type { ReactNode } from "react";
import { Inter, Oswald } from "next/font/google";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-title",
  display: "swap",
});
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { BASE_URL } from "@/lib/seo";

function buildGlobalSchema(lang: "de" | "fr") {
  const isFr = lang === "fr";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "TV Suisse",
        url: `${BASE_URL}/`,
        description: isFr
          ? "Fournisseur IPTV Premium en Suisse : plus de 30 000 chaînes TV en direct et 90 000+ films et séries VOD en HD."
          : "Premium IPTV-Anbieter in der Schweiz: über 30 000 Live-TV-Sender und 90 000+ Filme und Serien auf Abruf in HD.",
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
          areaServed: "CH",
          url: isFr ? `${BASE_URL}/fr/contact/` : `${BASE_URL}/contact/`,
        },
        areaServed: {
          "@type": "Country",
          name: "CH",
        },
        sameAs: [
          "https://www.instagram.com/tvsuisse911/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: isFr ? `${BASE_URL}/fr/` : `${BASE_URL}/`,
        name: isFr ? "TV Suisse — IPTV Suisse Premium" : "TV Suisse — IPTV Schweiz Premium",
        description: isFr
          ? "Service IPTV Premium en Suisse avec plus de 30 000 chaînes et 90 000+ VOD. Dès 11.99 CHF/mois."
          : "Premium IPTV Dienst mit über 30 000 Sendern und 90 000+ VOD. Ab 11.99 CHF/Monat.",
        publisher: { "@id": `${BASE_URL}/#organization` },
        inLanguage: isFr ? "fr-CH" : "de-CH",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: isFr
              ? `${BASE_URL}/fr/channels/?q={search_term_string}`
              : `${BASE_URL}/channels/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export default function RootHtmlShell({
  lang,
  children,
}: {
  lang: "de" | "fr";
  children: ReactNode;
}) {
  const globalSchema = buildGlobalSchema(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Analytics — remplacer G-XXXXXXXXXX par votre vrai ID */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GTM-P4SD8MXQ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GTM-P4SD8MXQ');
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
