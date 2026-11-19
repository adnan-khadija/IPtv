import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

const BASE_URL = "https://tvsuisse.ch";

export const metadata: Metadata = {
  title: "Contact | Support IPTV Suisse 24/7",
  description: "Contactez notre équipe support IPTV Suisse directement sur WhatsApp. Réponse rapide en moins de 2 minutes, 24h/24 et 7j/7.",
  keywords: ["support iptv suisse", "contact iptv", "iptv whatsapp", "service client iptv suisse"],
  alternates: {
    canonical: `${BASE_URL}/fr/contact`,
    languages: {
      "de-CH": `${BASE_URL}/contact`,
      "fr-CH": `${BASE_URL}/fr/contact`,
    },
  },
  openGraph: {
    title: "Contact | Support IPTV Suisse 24/7",
    description: "Contactez notre équipe support IPTV Suisse directement sur WhatsApp. Réponse rapide en moins de 2 minutes.",
    url: `${BASE_URL}/fr/contact`,
    locale: "fr_CH",
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "Support IPTV Suisse" }],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${BASE_URL}/fr/contact#webpage`,
  url: `${BASE_URL}/fr/contact`,
  name: "Contact — Support TV Suisse IPTV",
  description: "Support 24h/24 via WhatsApp pour votre abonnement IPTV Suisse.",
  inLanguage: "fr-CH",
  isPartOf: { "@id": `${BASE_URL}/#website` },
};

export default function ContactPageFr() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <ContactContent />
    </>
  );
}

