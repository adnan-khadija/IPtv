import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Blog IPTV Suisse | Guides, Tutoriels & Actualités",
  description:
    "Guides, tutoriels et actualités sur l'IPTV en Suisse. Comment installer, configurer et profiter de votre abonnement IPTV Premium.",
  keywords: [
    "blog iptv suisse", "guide iptv suisse", "tutoriel iptv", "iptv actualités suisse",
    "installer iptv", "configurer iptv smart tv", "meilleur iptv suisse",
  ],
  alternates: {
    canonical: `${BASE_URL}/fr/blog`,
    languages: {
      "de-CH": `${BASE_URL}/blog`,
      "fr-CH": `${BASE_URL}/fr/blog`,
    },
  },
  openGraph: {
    title: "Blog IPTV Suisse | Guides, Tutoriels & Actualités",
    description: "Guides, tutoriels et actualités sur l'IPTV en Suisse romande.",
    url: `${BASE_URL}/fr/blog`,
    locale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "Blog IPTV Suisse" }],
  },
};

const articlesFr = [
  {
    slug: "iptv-suisse-guide-complet",
    title: "IPTV Suisse : Guide Complet 2026",
    excerpt:
      "Tout ce que vous devez savoir sur l'IPTV en Suisse : fonctionnement, avantages, légalité, tarifs et choix du meilleur fournisseur.",
    date: "2026-11-05",
    readTime: "8 min",
    category: "Guide",
  },
  {
    slug: "meilleur-iptv-suisse-2026",
    title: "Meilleur IPTV Suisse 2026 — Comparatif & Avis",
    excerpt:
      "Comparatif complet des meilleurs abonnements IPTV en Suisse en 2026. Qualité HD, chaînes suisses (RTS, Blue Sport) et prix.",
    date: "2026-11-05",
    readTime: "9 min",
    category: "Comparatif",
  },
  {
    slug: "installer-iptv-smart-tv",
    title: "Comment Installer l'IPTV sur Smart TV (Samsung, LG, Android)",
    excerpt:
      "Tutoriel étape par étape pour configurer votre IPTV sur Samsung, LG, Android TV, Apple TV et Fire Stick en moins de 5 minutes.",
    date: "2026-11-05",
    readTime: "6 min",
    category: "Tutoriel",
  },
];

const blogSchemaFr = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${BASE_URL}/fr/blog#blog`,
  url: `${BASE_URL}/fr/blog`,
  name: "Blog IPTV Suisse — Guides & Conseils",
  description: "Guides, tutoriels et actualités sur l'IPTV en Suisse.",
  publisher: { "@id": `${BASE_URL}/#organization` },
  inLanguage: "fr-CH",
  blogPost: articlesFr.map((a) => ({
    "@type": "BlogPosting",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    url: `${BASE_URL}/fr/blog/${a.slug}`,
    author: { "@id": `${BASE_URL}/#organization` },
  })),
};

export default function BlogPageFr() {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchemaFr) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white uppercase tracking-tighter mb-4">
            Blog IPTV Suisse
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Guides d&apos;experts, tutoriels d&apos;installation et comparatifs pour profiter pleinement de votre IPTV en Suisse.
          </p>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesFr.map((article) => (
            <Link
              key={article.slug}
              href={`/fr/blog/${article.slug}`}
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
                    Lire l&apos;article →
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

