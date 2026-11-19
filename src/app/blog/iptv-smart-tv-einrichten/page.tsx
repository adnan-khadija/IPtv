import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "IPTV auf Smart TV einrichten — Samsung, LG, Android TV Anleitung",
  description:
    "Einfache Schritt-für-Schritt-Anleitung zur Einrichtung von IPTV auf Samsung Smart TV, LG webOS, Android TV, Apple TV und Fire Stick in 5 Minuten.",
  keywords: [
    "iptv smart tv einrichten", "iptv samsung smart tv", "iptv lg smart tv",
    "iptv android tv anleitung", "iptv smarters pro einrichten schweiz",
  ],
  alternates: {
    canonical: `${BASE_URL}/blog/iptv-smart-tv-einrichten`,
    languages: {
      "de-CH": `${BASE_URL}/blog/iptv-smart-tv-einrichten`,
      "fr-CH": `${BASE_URL}/fr/blog/installer-iptv-smart-tv`,
    },
  },
  openGraph: {
    title: "IPTV auf Smart TV einrichten — Anleitung",
    description: "Schritt-für-Schritt-Anleitung für Smart TV, Apple TV und Fire Stick.",
    url: `${BASE_URL}/blog/iptv-smart-tv-einrichten`,
    type: "article",
    locale: "de_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "IPTV Smart TV Anleitung" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "IPTV auf Smart TV einrichten — Samsung, LG, Android TV Anleitung",
  description: "Schritt-für-Schritt-Anleitung für Smart TV.",
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  author: { "@type": "Organization", name: "TV Suisse", url: BASE_URL },
  publisher: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/blog/iptv-smart-tv-einrichten`,
  inLanguage: "de-CH",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/blog/iptv-smart-tv-einrichten` },
};

const howToSchemaDe = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "IPTV auf Smart TV einrichten",
  description: "Anleitung zur Installation auf Samsung, LG und Android TV.",
  totalTime: "PT5M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "CHF", value: "0" },
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "IPTV-Abonnement bestellen",
      text: "Wählen Sie Ihr gewünschtes Paket (1, 3, 6 oder 12 Monate).",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "App im TV Store herunterladen",
      text: "Laden Sie 'IPTV Smarters Pro' oder 'IBO Player' auf Ihrem Fernseher herunter.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Zugangsdaten eingeben",
      text: "Wählen Sie 'Xtream Codes API' und tragen Sie Host, Benutzername und Passwort ein.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Streaming starten",
      text: "Die Senderliste lädt sich automatisch. Genießen Sie Live-TV in HD und 4K.",
    },
  ],
};

export default function ArticleSmartTvEinrichten() {
  return (
    <article className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchemaDe) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-300">Smart TV Anleitung</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
              Anleitung
            </span>
            <time className="text-sm text-gray-500">5. November 2026</time>
            <span className="text-sm text-gray-500">· 6 Min. Lesezeit</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white tracking-tighter leading-tight mb-6">
            IPTV auf Smart TV einrichten (Samsung, LG, Android TV)
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            In wenigen Schritten zum perfekten Fernseherlebnis: So installieren Sie Ihr IPTV-Abonnement
            auf allen gängigen Smart-TVs und Streaming-Boxen.
          </p>
        </header>

        <div className="prose prose-invert prose-lg max-w-none
          prose-headings:font-title prose-headings:tracking-tight
          prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-4
          prose-p:text-gray-300 prose-p:leading-relaxed
          prose-li:text-gray-300
          prose-strong:text-white
          prose-a:text-[var(--color-accent)] prose-a:no-underline hover:prose-a:underline">

          <h2>Voraussetzungen</h2>
          <ul>
            <li>Ein <strong>aktives IPTV-Abo</strong> mit Zugangsdaten (Host-URL, Benutzername, Passwort)</li>
            <li>Eine <strong>stabile Internetverbindung</strong> (mindestens 15 Mbit/s für HD, 30 Mbit/s für 4K)</li>
            <li>Ein Smart TV oder TV-Stick am WLAN oder LAN</li>
          </ul>

          <h2>Samsung Smart TV (Tizen OS)</h2>
          <ol>
            <li>Öffnen Sie den <strong>Samsung App Store</strong> auf Ihrem Fernseher.</li>
            <li>Suchen Sie nach <strong>&quot;IPTV Smarters Pro&quot;</strong> oder <strong>&quot;Set IPTV&quot;</strong>.</li>
            <li>Installieren Sie die App und wählen Sie <strong>&quot;Xtream Codes API&quot;</strong>.</li>
            <li>Geben Sie Ihre Zugangsdaten ein und bestätigen Sie mit <strong>&quot;Login&quot;</strong>.</li>
          </ol>

          <h2>LG Smart TV (webOS)</h2>
          <ol>
            <li>Öffnen Sie den <strong>LG Content Store</strong>.</li>
            <li>Laden Sie <strong>&quot;IBO Player Pro&quot;</strong> oder <strong>&quot;IPTV Smarters&quot;</strong> herunter.</li>
            <li>Tragen Sie Ihre Server-URL und Zugangsdaten ein.</li>
            <li>Fertig! Alle Kanäle und Filme stehen sofort bereit.</li>
          </ol>

          <h2>Android TV & Amazon Fire TV Stick</h2>
          <ol>
            <li>Öffnen Sie den <strong>Google Play Store</strong> bzw. den Amazon Store.</li>
            <li>Installieren Sie <strong>&quot;IPTV Smarters Pro&quot;</strong>.</li>
            <li>Loggen Sie sich ein und genießen Sie über 30 000 Sender.</li>
          </ol>

          <h2>Persönliche Hilfe nötig?</h2>
          <p>
            Unser Schweizer Support-Team hilft Ihnen jederzeit gerne per WhatsApp bei der Einrichtung.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Noch kein passendes IPTV-Abo?
          </h3>
          <p className="text-gray-400 mb-6">
            Abonnieren Sie jetzt und streamen Sie in unter 2 Stunden auf Ihrem Smart TV.
          </p>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg transition-all duration-300"
          >
            🔥 Zu den IPTV-Abonnements
          </Link>
        </div>
      </div>
    </article>
  );
}
