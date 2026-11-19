import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "IPTV Schweiz Blog | Anleitungen, Tests & News",
  description:
    "Guides, Tests und Neuigkeiten rund um IPTV in der Schweiz. So installieren, konfigurieren und nutzen Sie Ihr Premium IPTV-Abo optimal.",
  keywords: [
    "iptv schweiz blog", "iptv anleitung schweiz", "bestes iptv schweiz",
    "iptv einrichten", "smart tv iptv anleitung", "iptv test schweiz",
  ],
  alternates: {
    canonical: `${BASE_URL}/blog`,
    languages: {
      "de-CH": `${BASE_URL}/blog`,
      "fr-CH": `${BASE_URL}/fr/blog`,
    },
  },
  openGraph: {
    title: "IPTV Schweiz Blog | Anleitungen, Tests & News",
    description: "Guides, Tests und Neuigkeiten rund um IPTV in der Schweiz.",
    url: `${BASE_URL}/blog`,
    locale: "de_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "IPTV Schweiz Blog" }],
  },
};

const articlesDe = [
  {
    slug: "bestes-iptv-schweiz-2026",
    title: "Bestes IPTV Schweiz 2026 — Vergleich & Test",
    excerpt:
      "Umfassender Vergleich der besten IPTV-Anbieter in der Schweiz 2026. Bildqualität in 4K, Schweizer Sender (SRF, Blue Sport) und Preise im Test.",
    date: "2026-11-05",
    readTime: "10 Min.",
    category: "Vergleich",
  },
  {
    slug: "iptv-schweiz-komplett-anleitung",
    title: "IPTV Schweiz: Komplette Anleitung 2026",
    excerpt:
      "Alles, was Sie über IPTV in der Schweiz wissen müssen: Funktionsweise, Vorteile, Sender, Preise und die Wahl des richtigen Anbieters.",
    date: "2026-11-05",
    readTime: "8 Min.",
    category: "Ratgeber",
  },
  {
    slug: "iptv-smart-tv-einrichten",
    title: "IPTV auf Smart TV einrichten (Samsung, LG, Android TV)",
    excerpt:
      "Schritt-für-Schritt-Anleitung zur Installation Ihres IPTV-Abonnements auf Samsung, LG, Android TV, Apple TV und Fire Stick in 5 Minuten.",
    date: "2026-11-05",
    readTime: "6 Min.",
    category: "Anleitung",
  },
];

const blogSchemaDe = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${BASE_URL}/blog#blog`,
  url: `${BASE_URL}/blog`,
  name: "IPTV Schweiz Blog — TV Suisse",
  description: "Anleitungen, Tests und News zu IPTV in der Schweiz.",
  publisher: { "@id": `${BASE_URL}/#organization` },
  inLanguage: "de-CH",
  blogPost: articlesDe.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    url: `${BASE_URL}/blog/${a.slug}`,
    author: { "@id": `${BASE_URL}/#organization` },
  })),
};

export default function BlogPageDe() {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchemaDe) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white uppercase tracking-tighter mb-4">
            IPTV Schweiz Blog
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Praktische Anleitungen, Vergleiche und Tipps für das beste Fernseherlebnis in der Schweiz.
          </p>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesDe.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[var(--color-accent)]/50 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-[var(--color-accent)] transition-colors leading-tight">
                  {article.title}
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <time className="text-xs text-gray-500">{article.date}</time>
                  <span className="text-sm font-semibold text-[var(--color-accent)] group-hover:translate-x-1 transition-transform">
                    Artikel lesen →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
