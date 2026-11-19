import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Comment Installer l'IPTV sur Smart TV — Samsung, LG, Android TV",
  description:
    "Tutoriel étape par étape pour installer votre abonnement IPTV sur Samsung Smart TV, LG, Android TV, Apple TV et Fire Stick en moins de 5 minutes.",
  keywords: [
    "installer iptv smart tv", "iptv samsung", "iptv lg", "iptv android tv",
    "installer iptv suisse", "configurer iptv", "iptv smarters pro suisse",
  ],
  alternates: {
    canonical: `${BASE_URL}/fr/blog/installer-iptv-smart-tv`,
    languages: {
      "de-CH": `${BASE_URL}/blog/iptv-smart-tv-einrichten`,
      "fr-CH": `${BASE_URL}/fr/blog/installer-iptv-smart-tv`,
    },
  },
  openGraph: {
    title: "Comment Installer l'IPTV sur Smart TV",
    description: "Tutoriel étape par étape pour installer votre abonnement IPTV sur Smart TV.",
    url: `${BASE_URL}/fr/blog/installer-iptv-smart-tv`,
    type: "article",
    locale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "Installer IPTV Smart TV" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Comment Installer l'IPTV sur Smart TV — Samsung, LG, Android TV",
  description: "Tutoriel d'installation IPTV sur Smart TV, Apple TV et Fire Stick.",
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  author: { "@type": "Organization", name: "TV Suisse", url: BASE_URL },
  publisher: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/fr/blog/installer-iptv-smart-tv`,
  inLanguage: "fr-CH",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/fr/blog/installer-iptv-smart-tv` },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Comment installer l'IPTV sur Smart TV",
  description: "Guide d'installation IPTV sur Samsung, LG, Android TV et Apple TV.",
  totalTime: "PT5M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "CHF", value: "0" },
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Souscrire un abonnement IPTV",
      text: "Choisissez votre forfait (1, 3, 6 ou 12 mois) et commandez via WhatsApp.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Télécharger l'application IPTV",
      text: "Sur votre Smart TV, ouvrez le store et téléchargez IPTV Smarters Pro, IBO Player Pro ou Set IPTV.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Entrer vos identifiants",
      text: "Ouvrez l'application, choisissez 'Xtream Codes API' et entrez le Host, Username et Password reçus par email.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Profiter de vos chaînes",
      text: "La liste des chaînes se charge automatiquement. Naviguez par pays ou catégorie et commencez à regarder.",
    },
  ],
};

export default function ArticleInstallationFr() {
  return (
    <article className="min-h-screen pt-20 pb-24 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/fr" className="hover:text-white transition-colors">Accueil</Link>
          <span>/</span>
          <Link href="/fr/blog" className="hover:text-white transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-300">Installer IPTV Smart TV</span>
        </nav>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-full">
              Tutoriel
            </span>
            <time className="text-sm text-gray-500">5 novembre 2026</time>
            <span className="text-sm text-gray-500">· 6 min de lecture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white tracking-tighter leading-tight mb-6">
            Comment Installer l&apos;IPTV sur Smart TV
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Tutoriel complet pour installer votre abonnement IPTV sur Samsung, LG, Android TV,
            Apple TV et Amazon Fire Stick en moins de 5 minutes.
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

          <h2>Prérequis</h2>
          <ul>
            <li>Un <strong>abonnement IPTV actif</strong> (identifiants reçus par WhatsApp ou email)</li>
            <li>Une <strong>connexion Internet stable</strong> (minimum 15 Mbps pour HD, 30 Mbps pour 4K)</li>
            <li>Votre Smart TV (Samsung, LG, Sony, Philips, etc.) connectée au réseau</li>
          </ul>

          <h2>Installation sur Samsung Smart TV (Tizen)</h2>
          <ol>
            <li>Ouvrez le <strong>Samsung App Store</strong> sur votre TV</li>
            <li>Recherchez <strong>&quot;IPTV Smarters Pro&quot;</strong> ou <strong>&quot;Set IPTV&quot;</strong></li>
            <li>Téléchargez et installez l&apos;application</li>
            <li>Ouvrez l&apos;app et sélectionnez <strong>&quot;Xtream Codes API&quot;</strong></li>
            <li>Entrez vos identifiants (Host, Utilisateur, Mot de passe)</li>
            <li>Cliquez sur <strong>&quot;Se connecter&quot;</strong> — la liste des chaînes se charge immédiatement</li>
          </ol>

          <h2>Installation sur LG Smart TV (webOS)</h2>
          <ol>
            <li>Ouvrez le <strong>LG Content Store</strong></li>
            <li>Recherchez <strong>&quot;IBO Player Pro&quot;</strong> ou <strong>&quot;IPTV Smarters&quot;</strong></li>
            <li>Installez l&apos;application</li>
            <li>Entrez vos accès et profitez de vos chaînes en direct</li>
          </ol>

          <h2>Installation sur Android TV & Fire Stick</h2>
          <ol>
            <li>Rendez-vous sur le <strong>Google Play Store</strong> ou l&apos;Amazon App Store</li>
            <li>Installez <strong>&quot;IPTV Smarters Pro&quot;</strong></li>
            <li>Connectez-vous avec vos identifiants Xtream Codes</li>
          </ol>

          <h2>Besoin d&apos;assistance ?</h2>
          <p>
            Notre support client vous assiste pas à pas gratuitement par WhatsApp.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Besoin d&apos;aide pour configurer votre TV ?
          </h3>
          <p className="text-gray-400 mb-6">
            Contactez notre support WhatsApp, nous vous répondons en moins de 2 minutes.
          </p>
          <Link
            href="/fr#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg transition-all duration-300"
          >
            🔥 Voir les abonnements
          </Link>
        </div>
      </div>
    </article>
  );
}

