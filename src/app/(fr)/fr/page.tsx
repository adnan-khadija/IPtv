import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Pricing from "@/components/sections/Pricing";
import Devices from "@/components/sections/Devices";
import ChannelsAndVOD from "@/components/sections/ChannelsAndVOD";
import WhatsAppReviews from "@/components/sections/WhatsAppReviews";
import FAQ from "@/components/sections/FAQ";

import { contentFr } from "@/lib/content/fr";
import { BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "IPTV Suisse | Abonnement Premium dès 11.99 CHF — TV Suisse" },
  description:
    "IPTV Suisse Premium : 30 000+ chaînes TV en direct et 90 000+ films & séries. HD sans coupure, activation immédiate. Dès 11.99 CHF/mois.",
  keywords: [
    "iptv suisse", "iptv abonnement suisse", "meilleur iptv suisse",
    "iptv suisse pas cher", "iptv suisse hd", "abonnement iptv",
    "iptv genève", "iptv lausanne", "iptv fribourg", "iptv neuchâtel",
    "iptv suisse romande", "tv suisse iptv", "iptv sans coupure",
  ],
  alternates: buildAlternates("/fr/", "/", "/fr/"),
  openGraph: {
    title: "IPTV Suisse | Meilleur Abonnement IPTV 30 000+ Chaînes",
    description: "IPTV Suisse Premium : 30 000+ chaînes en direct, 90 000+ films & séries. HD sans coupure. Dès 11.99 CHF/mois.",
    url: `${BASE_URL}/fr/`,
    locale: "fr_CH",
    alternateLocale: "de_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "TV Suisse — IPTV Premium Suisse" }],
  },
};

// Schema.org — Page d'accueil FR : Offres + FAQ
const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/fr/#webpage`,
      url: `${BASE_URL}/fr/`,
      name: "IPTV Suisse — Meilleur Abonnement IPTV Premium",
      description: "IPTV Suisse Premium : 30 000+ chaînes HD et 90 000+ VOD. Activation immédiate, sans coupure.",
      inLanguage: "fr-CH",
      isPartOf: { "@id": `${BASE_URL}/#website` },
    },
    {
      "@type": "ItemList",
      name: "Abonnements IPTV Suisse",
      description: "Offres d'abonnement IPTV Premium disponibles en Suisse",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Offer",
            name: "Abonnement IPTV 1 Mois",
            url: `${BASE_URL}/fr/#pricing`,
            price: "11.99",
            priceCurrency: "CHF",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${BASE_URL}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Offer",
            name: "Abonnement IPTV 3 Mois",
            url: `${BASE_URL}/fr/#pricing`,
            price: "19.99",
            priceCurrency: "CHF",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${BASE_URL}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Offer",
            name: "Abonnement IPTV 6 Mois",
            url: `${BASE_URL}/fr/#pricing`,
            price: "30.99",
            priceCurrency: "CHF",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${BASE_URL}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Offer",
            name: "Abonnement IPTV 12 Mois",
            url: `${BASE_URL}/fr/#pricing`,
            price: "45.99",
            priceCurrency: "CHF",
            availability: "https://schema.org/InStock",
            seller: { "@id": `${BASE_URL}/#organization` },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/fr/#faq`,
      inLanguage: "fr-CH",
      isPartOf: { "@id": `${BASE_URL}/fr/#webpage` },
      mainEntity: contentFr.faq.questions.map((item: { q: string; a: string }) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function HomePageFr() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Hero content={contentFr.hero} pricing={contentFr.pricing} />
      <ChannelsAndVOD content={contentFr.sliders} />
      <Features content={contentFr.features} />
      <Pricing content={contentFr.pricing} />
      <Devices content={contentFr.devices} />
      <WhatsAppReviews content={contentFr.whatsappReviews} />
      <FAQ content={contentFr.faq} />
    </>
  );
}

