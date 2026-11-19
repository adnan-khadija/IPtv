import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Bestes IPTV Schweiz 2026 — Vergleich & Test",
  description:
    "Vergleich der besten IPTV-Anbieter in der Schweiz 2026. Preis, Qualität, Senderliste, Geräte und Kundenbewertungen im umfassenden Test.",
  keywords: [
    "bestes iptv schweiz", "iptv schweiz vergleich", "iptv schweiz test",
    "iptv anbieter schweiz", "iptv schweiz 2026", "iptv test schweiz",
    "iptv schweiz erfahrungen", "iptv vergleich",
  ],
  alternates: { canonical: `${BASE_URL}/blog/meilleur-iptv-schweiz-2026` },
  openGraph: {
    title: "Bestes IPTV Schweiz 2026 — Vergleich & Test",
    description: "Vergleich der besten IPTV-Anbieter in der Schweiz 2026.",
    url: `${BASE_URL}/blog/meilleur-iptv-schweiz-2026`,
    type: "article",
    locale: "de_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "IPTV Schweiz Vergleich 2026" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Bestes IPTV Schweiz 2026 — Vergleich & Test",
  description: "Vergleich der besten IPTV-Anbieter in der Schweiz 2026.",
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  author: { "@type": "Organization", name: "TV Suisse", url: BASE_URL },
  publisher: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/blog/meilleur-iptv-schweiz-2026`,
  inLanguage: "de-CH",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/blog/meilleur-iptv-schweiz-2026` },
};

export default function ArticleIPTVVergleich() {
  return (
    <article className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-300">IPTV Schweiz Vergleich</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
              Vergleich
            </span>
            <time className="text-sm text-gray-500">5. November 2026</time>
            <span className="text-sm text-gray-500">· 10 Min. Lesezeit</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white tracking-tighter leading-tight mb-6">
            Bestes IPTV Schweiz 2026 — Vergleich & Test
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Welcher IPTV-Anbieter ist der beste in der Schweiz? Wir vergleichen Preis, Qualität,
            Senderliste und Support der Top-Anbieter.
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

          <h2>Was ist IPTV und warum ist es in der Schweiz so beliebt?</h2>
          <p>
            <strong>IPTV</strong> (Internet Protocol Television) ermöglicht es Ihnen, Fernsehsender und
            Video-on-Demand (VOD) über Ihre Internetverbindung zu empfangen. In der Schweiz wächst die
            Nachfrage nach IPTV-Diensten rasant, da sie ein hervorragendes Preis-Leistungs-Verhältnis bieten.
          </p>

          <h2>Worauf sollten Sie bei einem IPTV-Anbieter achten?</h2>
          <ul>
            <li><strong>Serverstabilität</strong> — Keine Unterbrechungen, besonders bei Sportevents</li>
            <li><strong>Senderanzahl</strong> — Mindestens 20 000 für ein gutes Angebot</li>
            <li><strong>Bildqualität</strong> — HD ist Pflicht, 4K ist ideal</li>
            <li><strong>Schweizer Sender</strong> — SRF, RTS, RSI, Blue Sport, MySports</li>
            <li><strong>Kundensupport</strong> — Am besten per WhatsApp für schnelle Hilfe</li>
            <li><strong>Kostenloser Test</strong> — Seriöse Anbieter bieten 24h gratis</li>
          </ul>

          <h2>IPTV Preisvergleich Schweiz 2026</h2>
          <p>Hier ist ein Überblick der typischen Preise für Premium-IPTV in der Schweiz:</p>

          {/* Price comparison table */}
          <div className="not-prose my-8 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-white font-bold">Laufzeit</th>
                  <th className="text-left py-3 px-4 text-white font-bold">Normalpreis</th>
                  <th className="text-left py-3 px-4 text-white font-bold">Aktionspreis</th>
                  <th className="text-left py-3 px-4 text-white font-bold">Pro Monat</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">1 Monat</td>
                  <td className="py-3 px-4 line-through text-gray-500">21.99 CHF</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">11.99 CHF</td>
                  <td className="py-3 px-4">11.99 CHF</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">3 Monate</td>
                  <td className="py-3 px-4 line-through text-gray-500">35.99 CHF</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">19.99 CHF</td>
                  <td className="py-3 px-4">6.66 CHF</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">6 Monate</td>
                  <td className="py-3 px-4 line-through text-gray-500">55.99 CHF</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">30.99 CHF</td>
                  <td className="py-3 px-4">5.17 CHF</td>
                </tr>
                <tr className="bg-[var(--color-accent)]/5">
                  <td className="py-3 px-4 font-bold text-white">12 Monate ⭐</td>
                  <td className="py-3 px-4 line-through text-gray-500">83.99 CHF</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">45.99 CHF</td>
                  <td className="py-3 px-4 font-bold text-white">3.83 CHF</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Vorteile von Premium IPTV gegenüber Swisscom TV</h2>
          <ul>
            <li><strong>Preis</strong>: Ab 3.83 CHF/Monat vs. 29.90 CHF/Monat (Swisscom)</li>
            <li><strong>Senderanzahl</strong>: 30 000+ vs. ca. 300 Sender</li>
            <li><strong>VOD-Katalog</strong>: 90 000+ Filme & Serien inklusive</li>
            <li><strong>Vertragsbindung</strong>: Keine vs. 24 Monate bei Swisscom</li>
            <li><strong>Internationale Sender</strong>: Alle Länder vs. begrenzte Auswahl</li>
          </ul>

          <h2>Unterstützte Geräte</h2>
          <p>Premium IPTV funktioniert auf praktisch jedem Gerät:</p>
          <ul>
            <li><strong>Smart TV</strong>: Samsung, LG, Sony, Philips</li>
            <li><strong>Streaming-Boxen</strong>: Android TV Box, Apple TV, Fire Stick</li>
            <li><strong>Mobil</strong>: iPhone, iPad, Android-Smartphone und -Tablet</li>
            <li><strong>Computer</strong>: Windows, macOS via VLC oder Web-Player</li>
          </ul>

          <h2>Fazit: Bestes IPTV Schweiz 2026</h2>
          <p>
            Ein guter IPTV-Dienst in der Schweiz bietet <strong>stabile Server, 30 000+ Sender in HD/4K,
            alle Schweizer Kanäle und einen reaktionsschnellen Support</strong>. Bei einem Preis ab
            3.83 CHF/Monat gibt es keinen Grund, es nicht zu testen.
          </p>

        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Jetzt IPTV Schweiz testen
          </h3>
          <p className="text-gray-400 mb-6">
            24h kostenloser Test. Sofortige Aktivierung über WhatsApp.
          </p>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg transition-all duration-300"
          >
            🔥 IPTV-Angebote ansehen
          </Link>
        </div>
      </div>
    </article>
  );
}

