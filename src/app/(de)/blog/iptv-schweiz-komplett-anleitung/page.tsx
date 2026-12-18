import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Wie funktioniert IPTV in der Schweiz? Ratgeber",
  description:
    "Kompletter Leitfaden zu IPTV in der Schweiz 2026: Funktionsweise, Vorteile, Schweizer Sender, Preise, rechtliche Situation und Anbieterwahl.",
  keywords: [
    "wie funktioniert iptv", "was ist iptv schweiz", "iptv anleitung schweiz", "iptv schweiz legal",
    "iptv schweizer sender", "iptv ratgeber schweiz",
  ],
  alternates: buildAlternates(
    "/blog/iptv-schweiz-komplett-anleitung/",
    "/blog/iptv-schweiz-komplett-anleitung/",
    "/fr/blog/iptv-suisse-guide-complet/"
  ),
  openGraph: {
    title: "Wie funktioniert IPTV in der Schweiz? Ratgeber 2026",
    description: "Alles über IPTV in der Schweiz: Funktionsweise, Sender und Preise.",
    url: `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/`,
    type: "article",
    locale: "de_CH",
    alternateLocale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "IPTV Schweiz Anleitung 2026" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "IPTV Schweiz: Komplette Anleitung 2026",
  description: "Umfassender Ratgeber zu IPTV in der Schweiz.",
  image: `${BASE_URL}/og-image.png`,
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  author: { "@id": `${BASE_URL}/#organization` },
  publisher: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/`,
  inLanguage: "de-CH",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/blog/iptv-schweiz-komplett-anleitung/` },
};

export default function ArticleAnleitungDe() {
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
          <Link href="/blog/" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-300">IPTV Schweiz Anleitung</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
              Ratgeber
            </span>
            <time className="text-sm text-gray-500">5. November 2026</time>
            <span className="text-sm text-gray-500">· 8 Min. Lesezeit</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white tracking-tighter leading-tight mb-6">
            Wie funktioniert IPTV in der Schweiz? (Ratgeber 2026)
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Alles, was Sie über IPTV in der Schweiz wissen müssen: Funktionsweise, Vorteile,
            Installation und wie Sie das beste Angebot finden.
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

          <h2>Wie funktioniert IPTV?</h2>
          <p>
            IPTV steht für <strong>Internet Protocol Television</strong>. Statt über Satellitenschüssel
            oder Antennenkabel werden Fernsehsender über Ihre bestehende Internetverbindung gestreamt.
            Das bedeutet: kein Techniker, keine Kabelverlegung und maximale Flexibilität auf jedem Bildschirm.
          </p>

          <h2>Warum wechseln immer mehr Schweizer zu IPTV?</h2>
          <ul>
            <li><strong>Enorme Ersparnis</strong>: Klassische Schweizer TV-Pakete kosten oft 30–60 CHF pro Monat. Mit Premium IPTV zahlen Sie ab 3.83 CHF/Monat.</li>
            <li><strong>Über 30 000 Live-Sender</strong>: Alle Schweizer Sender (SRF, RTS, RSI) plus Deutschland, Österreich, Frankreich, UK, USA und die ganze Welt.</li>
            <li><strong>Alle Sportübertragungen</strong>: Champions League, Premier League, Bundesliga, Super League und Formel 1 ohne teure Zusatzabos.</li>
            <li><strong>90 000+ Filme & Serien</strong>: Riesiges VOD-Archiv mit täglichen Aktualisierungen.</li>
          </ul>

          <h2>In 4 Schritten startklar</h2>
          <ol>
            <li><strong>Abo auswählen</strong> (1, 3, 6 oder 12 Monate).</li>
            <li><strong>Zugangsdaten erhalten</strong>: Innerhalb von 2 Stunden per WhatsApp oder E-Mail.</li>
            <li><strong>App herunterladen</strong>: Z.B. IPTV Smarters Pro oder IBO Player auf Ihrem Smart TV.</li>
            <li><strong>Einloggen & genießen</strong>: Zugangsdaten eingeben und sofort fernsehen.</li>
          </ol>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Bereit für bestes Fernsehen in der Schweiz?
          </h3>
          <p className="text-gray-400 mb-6">
            Jetzt 24h unverbindlich testen. Aktivierung in wenigen Minuten.
          </p>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg transition-all duration-300"
          >
            🔥 Zu den IPTV-Angeboten
          </Link>
        </div>
      </div>
    </article>
  );
}

