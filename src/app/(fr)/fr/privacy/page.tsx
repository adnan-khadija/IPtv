import type { Metadata } from "next";
import { waLink } from "@/lib/whatsapp";
import { BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment nous collectons, utilisons et protégeons vos données personnelles : données traitées, finalités, durée de conservation, cookies et vos droits.",
  alternates: buildAlternates("/fr/privacy/", "/privacy/", "/fr/privacy/"),
  openGraph: {
    title: "Politique de confidentialité",
    description:
      "Comment nous collectons, utilisons et protégeons vos données personnelles : données traitées, finalités, durée de conservation, cookies et vos droits.",
    url: `${BASE_URL}/fr/privacy/`,
    locale: "fr_CH",
    alternateLocale: "de_CH",
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8 last:mb-0">
      <h2 className="mb-3 text-xl font-bold text-[var(--color-text-primary)]">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPageFr() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-10">
          <h1 className="mb-2 text-4xl font-black text-[var(--color-text-primary)]">
            Politique de confidentialité
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">Dernière mise à jour : Septembre 2026</p>
        </header>

        <p className="mb-8 text-base leading-relaxed text-[var(--color-text-secondary)]">
          La protection de votre vie privée est essentielle pour nous. Cette politique explique quelles données nous traitons, pourquoi, et quels droits vous pouvez exercer.
        </p>

        <div className="card-glass rounded-2xl p-8">
          <Section title="1. Minimisation des données">
            <p>Nous ne collectons que les données strictement nécessaires à la fourniture de votre abonnement. Vos données personnelles ne sont jamais vendues, louées ni échangées.</p>
          </Section>
          <Section title="2. Données que nous traitons">
            <p>Données de contact : votre numéro WhatsApp et, le cas échéant, votre adresse e-mail afin de vous envoyer vos accès et vous assister.</p>
            <p>Données d&apos;abonnement : forfait choisi, date d&apos;activation et date d&apos;expiration.</p>
            <p>Données techniques : vos identifiants d&apos;accès au service ainsi que les informations minimales nécessaires au dépannage (type d&apos;appareil, application utilisée).</p>
            <p>Nous ne collectons ni pièce d&apos;identité, ni adresse postale, ni coordonnées bancaires — les paiements sont traités par nos prestataires (PayPal, fournisseurs de cartes) qui ne nous transmettent pas vos numéros de carte.</p>
          </Section>
          <Section title="3. Finalités du traitement">
            <p>Vos données servent exclusivement à activer et gérer votre abonnement, assurer le support technique, traiter les remboursements et respecter nos obligations légales.</p>
            <p>Nous n&apos;utilisons pas vos données à des fins de profilage publicitaire.</p>
          </Section>
          <Section title="4. Base légale">
            <p>Le traitement repose sur l&apos;exécution du contrat conclu avec vous (fourniture de l&apos;abonnement), sur notre intérêt légitime à assurer la sécurité du service et sur votre consentement lorsque celui-ci est requis.</p>
          </Section>
          <Section title="5. Partage avec des tiers">
            <p>Vos données ne sont transmises qu&apos;aux prestataires indispensables au fonctionnement du service : prestataires de paiement et hébergeurs d&apos;infrastructure serveur.</p>
            <p>Ils ne reçoivent que les données nécessaires à leur mission et sont soumis à une obligation de confidentialité. Aucun partage à des fins commerciales n&apos;a lieu.</p>
          </Section>
          <Section title="6. Durée de conservation">
            <p>Les données d&apos;abonnement sont conservées pendant la durée de votre abonnement puis aussi longtemps que l&apos;exigent nos obligations comptables et légales, avant d&apos;être supprimées ou anonymisées.</p>
          </Section>
          <Section title="7. Sécurité">
            <p>Nous appliquons des mesures techniques et organisationnelles appropriées pour protéger vos données contre la perte, l&apos;accès non autorisé et la divulgation, notamment des communications chiffrées et un accès restreint.</p>
          </Section>
          <Section title="8. Cookies et mesure d&apos;audience">
            <p>Notre site n&apos;utilise que les cookies nécessaires à son fonctionnement et, le cas échéant, des statistiques d&apos;accès agrégées. Vous pouvez refuser les cookies dans votre navigateur.</p>
          </Section>
          <Section title="9. Vos droits">
            <p>Conformément à la loi fédérale sur la protection des données (LPD révisée) et, le cas échéant, au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité.</p>
            <p>Pour les exercer, contactez-nous via notre canal WhatsApp officiel. Nous répondons dans les plus brefs délais, au maximum sous 30 jours.</p>
          </Section>
          <Section title="10. Contact">
            <p>Pour toute question concernant cette politique ou le traitement de vos données, notre équipe est joignable 24h/24 et 7j/7 sur WhatsApp.</p>
          </Section>

          <div className="mt-10 border-t border-white/10 pt-6">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-black shadow-lg transition-all hover:bg-[#20ba5a]"
            >
              Contacter le support WhatsApp 24/7
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
