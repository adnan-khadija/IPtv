import type { Metadata } from "next";
import ChannelsBrowser from "@/components/sections/ChannelsBrowser";
import { contentFr } from "@/lib/content/fr";
import { channelCountries } from "@/lib/data/channel-countries";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Liste des Chaînes IPTV | 41 000+ Chaînes TV en Direct",
  description: "Découvrez la liste complète des chaînes IPTV : plus de 41 000 chaînes en direct de 40 pays, de la Suisse au monde entier. Sport, cinéma, news et VOD.",
  keywords: ["liste chaînes iptv", "chaînes iptv suisse", "iptv chaînes françaises", "liste iptv", "chaînes sport iptv"],
  alternates: {
    canonical: `${BASE_URL}/fr/channels`,
    languages: {
      "de-CH": `${BASE_URL}/channels`,
      "fr-CH": `${BASE_URL}/fr/channels`,
    },
  },
  openGraph: {
    title: "Liste des Chaînes IPTV | 41 000+ Chaînes TV en Direct",
    description: "Découvrez la liste complète des chaînes IPTV : plus de 41 000 chaînes en direct de 40 pays. Sport, cinéma, news et VOD.",
    url: `${BASE_URL}/fr/channels`,
    locale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "Liste Chaînes IPTV Suisse" }],
  },
};

const c = contentFr.channelsPage;

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${BASE_URL}/fr/channels#webpage`,
  url: `${BASE_URL}/fr/channels`,
  name: c.title,
  description: c.subtitle,
  inLanguage: "fr-CH",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  mainEntity: {
    "@type": "ItemList",
    name: c.title,
    numberOfItems: channelCountries.length,
    itemListElement: channelCountries.map((country, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${country.name.fr ?? country.name.de} — ${country.count} ${c.channels}`,
    })),
  },
};

export default function ChannelsPageFr() {
  return (
    <div className="min-h-screen pt-16 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-black font-title text-white uppercase tracking-tighter mb-4">
            {c.title}
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            {c.subtitle}
          </p>
        </div>

        <ChannelsBrowser
          lang="fr"
          strings={{
            searchPlaceholder: c.searchPlaceholder,
            back: c.back,
            channels: c.channels,
            categories: c.categories,
            loading: c.loading,
            error: c.error,
            noResults: c.noResults,
            resultsCapped: c.resultsCapped,
          }}
        />
      </div>
    </div>
  );
}

