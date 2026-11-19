import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Meilleur IPTV Suisse 2026 — Comparatif, Test & Prix",
  description:
    "Quel est le meilleur abonnement IPTV en Suisse en 2026 ? Comparatif détaillé des fournisseurs, prix en CHF, chaînes suisses (RTS, Blue Sport) et qualité de service.",
  keywords: [
    "meilleur iptv suisse", "iptv suisse comparatif", "iptv suisse test",
    "fournisseur iptv suisse", "iptv suisse avis", "abonnement iptv suisse pas cher",
  ],
  alternates: {
    canonical: `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026`,
    languages: {
      "de-CH": `${BASE_URL}/blog/bestes-iptv-schweiz-2026`,
      "fr-CH": `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026`,
    },
  },
  openGraph: {
    title: "Meilleur IPTV Suisse 2026 — Comparatif & Test",
    description: "Comparatif des meilleurs fournisseurs IPTV en Suisse en 2026.",
    url: `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026`,
    type: "article",
    locale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "Comparatif IPTV Suisse 2026" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Meilleur IPTV Suisse 2026 — Comparatif, Test & Prix",
  description: "Comparatif des meilleurs abonnements IPTV en Suisse en 2026.",
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  author: { "@type": "Organization", name: "TV Suisse", url: BASE_URL },
  publisher: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026`,
  inLanguage: "fr-CH",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/fr/blog/meilleur-iptv-suisse-2026` },
};

export default function ArticleMeilleurIPTVFr() {
  return (
    <article className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/fr" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/fr/blog" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-300">Meilleur IPTV Suisse</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
              Comparatif
            </span>
            <time className="text-sm text-gray-500">5 novembre 2026</time>
            <span className="text-sm text-gray-500">· 9 min de lecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white tracking-tighter leading-tight mb-6">
            Meilleur IPTV Suisse 2026 : Le Comparatif Complet
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Vous cherchez un abonnement IPTV fiable et stable en Suisse ? Découvrez notre analyse détaillée
            sur la qualité des serveurs, les prix en CHF et les chaînes indispensables.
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

          <h2>Les critères d&apos;un excellent service IPTV en Suisse</h2>
          <ul>
            <li><strong>Stabilité absolue des serveurs (Anti-Freeze)</strong> : Aucune coupure pendant les grands matchs de football ou de hockey.</li>
            <li><strong>Bouquet Suisse complet</strong> : RTS 1, RTS 2, SRF, RSI, Blue Sports, MySports en haute définition.</li>
            <li><strong>Catalogue VOD actualisé</strong> : Dernières nouveautés films et séries Netflix, Disney+, Prime.</li>
            <li><strong>Support client réactif</strong> : Assistance directe sur WhatsApp avec réponse en quelques minutes.</li>
          </ul>

          <h2>Grille tarifaire recommandée</h2>
          <div className="not-prose my-8 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-white font-bold">Durée</th>
                  <th className="text-left py-3 px-4 text-white font-bold">Prix Promo</th>
                  <th className="text-left py-3 px-4 text-white font-bold">Prix par mois</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">1 Mois</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">11.99 CHF</td>
                  <td className="py-3 px-4">11.99 CHF/m</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">3 Mois</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">19.99 CHF</td>
                  <td className="py-3 px-4">6.66 CHF/m</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4">6 Mois</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">30.99 CHF</td>
                  <td className="py-3 px-4">5.17 CHF/m</td>
                </tr>
                <tr className="bg-[var(--color-accent)]/5">
                  <td className="py-3 px-4 font-bold text-white">12 Mois ⭐</td>
                  <td className="py-3 px-4 text-[var(--color-accent)] font-bold">45.99 CHF</td>
                  <td className="py-3 px-4 font-bold text-white">3.83 CHF/m</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Conclusion du comparatif</h2>
          <p>
            Pour la Suisse, choisir un abonnement premium avec support réactif et bouquets suisses complets
            est la solution la plus économique et confortable pour remplacer les forfaits box traditionnels.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Demandez votre test gratuit de 24 heures
          </h3>
          <p className="text-gray-400 mb-6">
            Testez la fluidité et toutes les chaînes sur votre TV sans engagement.
          </p>
          <Link
            href="/fr#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg transition-all duration-300"
          >
            🔥 Découvrir les abonnements
          </Link>
        </div>
      </div>
    </article>
  );
}

