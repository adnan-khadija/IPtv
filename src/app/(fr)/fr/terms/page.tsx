import type { Metadata } from "next";
import { waLink } from "@/lib/whatsapp";
import { BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description:
    "Conditions générales de vente de notre abonnement IPTV Suisse : souscription, activation, paiement, utilisation autorisée, disponibilité et responsabilité.",
  alternates: buildAlternates("/fr/terms/", "/terms/", "/fr/terms/"),
  openGraph: {
    title: "Conditions Générales de Vente",
    description:
      "Conditions générales de vente de notre abonnement IPTV Suisse : souscription, activation, paiement, utilisation autorisée, disponibilité et responsabilité.",
    url: `${BASE_URL}/fr/terms/`,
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

export default function TermsPageFr() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-10">
          <h1 className="mb-2 text-4xl font-black text-[var(--color-text-primary)]">
            Conditions Générales de Vente
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">Dernière mise à jour : Septembre 2026</p>
        </header>

        <p className="mb-8 text-base leading-relaxed text-[var(--color-text-secondary)]">
          Ces conditions régissent l&apos;accès à notre service IPTV et son utilisation. En souscrivant un abonnement, vous confirmez les avoir lues et acceptées dans leur intégralité.
        </p>

        <div className="card-glass rounded-2xl p-8">
          <Section title="1. Acceptation des conditions">
            <p>En accédant à nos services ou en souscrivant un abonnement, vous acceptez ces conditions. Si vous ne les acceptez pas, vous ne devez pas utiliser le service.</p>
            <p>Nous pouvons modifier ces conditions à tout moment. La version publiée sur cette page fait foi ; les modifications importantes sont annoncées via notre canal WhatsApp officiel.</p>
          </Section>
          <Section title="2. Description du service">
            <p>Nous proposons un service technique de streaming IPTV donnant accès à des chaînes de télévision en direct et à un catalogue VOD via des applications tierces compatibles (IPTV Smarters Pro, IBO Player, Set IPTV, portail MAG, Xtream Codes, etc.).</p>
            <p>Nous fournissons l&apos;accès technique au flux. Nous ne produisons, n&apos;éditons ni ne contrôlons les contenus diffusés par les chaînes ; le catalogue peut évoluer selon les sources disponibles sans préavis.</p>
          </Section>
          <Section title="3. Souscription et activation">
            <p>Les abonnements sont souscrits via notre support WhatsApp. Après confirmation du paiement, vous recevez vos identifiants d&apos;accès, généralement en moins de deux heures.</p>
            <p>Vous vous engagez à fournir des informations exactes. Un abonnement est personnel et destiné à un usage privé, non commercial.</p>
          </Section>
          <Section title="4. Tarifs et paiement">
            <p>Les prix sont indiqués en francs suisses (CHF), taxes comprises le cas échéant. Nous acceptons PayPal ainsi que les cartes bancaires (Visa, Mastercard).</p>
            <p>Chaque abonnement est payé en une seule fois pour la durée choisie. Il n&apos;y a aucun prélèvement récurrent, aucun renouvellement automatique ni engagement de durée minimale.</p>
          </Section>
          <Section title="5. Durée et renouvellement">
            <p>L&apos;abonnement commence dès l&apos;activation de vos identifiants et prend fin automatiquement au terme de la durée souscrite.</p>
            <p>Le renouvellement est volontaire : contactez-nous simplement avant l&apos;échéance. Rien ne sera facturé sans votre accord explicite.</p>
          </Section>
          <Section title="6. Utilisation autorisée">
            <p>Sauf mention contraire, un abonnement autorise un flux simultané. Vous pouvez enregistrer vos identifiants sur plusieurs appareils (Smart TV, smartphone, tablette, ordinateur), mais un seul appareil peut lire un flux à la fois.</p>
            <p>Le partage, la revente, la diffusion publique ou la transmission de vos identifiants sont interdits et entraînent une suspension immédiate sans remboursement.</p>
          </Section>
          <Section title="7. Identifiants et sécurité du compte">
            <p>Vous êtes responsable de la confidentialité de vos identifiants et de toute activité effectuée depuis votre compte.</p>
            <p>En cas de perte, de vol ou d&apos;utilisation non autorisée, informez-nous immédiatement afin que nous puissions réémettre vos accès.</p>
          </Section>
          <Section title="8. Disponibilité et maintenance">
            <p>Nous mettons tout en œuvre pour assurer un service stable et continu ; une disponibilité sans interruption ne peut toutefois être garantie à 100 %.</p>
            <p>Des interruptions peuvent survenir lors de opérations de maintenance, de pannes de fournisseurs en amont ou pour des raisons indépendantes de notre volonté.</p>
          </Section>
          <Section title="9. Prérequis techniques">
            <p>Pour la Full HD, nous recommandons une connexion Internet stable d&apos;au moins 15 Mbit/s, et 30 Mbit/s pour une qualité optimale. Une connexion filaire (Ethernet) offre les meilleurs résultats.</p>
            <p>La qualité de lecture dépend de votre connexion, de votre matériel et de votre fournisseur d&apos;accès Internet.</p>
          </Section>
          <Section title="10. Suspension et résiliation">
            <p>En cas de violation de ces conditions, nous pouvons suspendre ou résilier l&apos;accès, notamment en cas de partage d&apos;identifiants, de tentative de revente ou d&apos;usage abusif.</p>
            <p>Les conditions de remboursement sont détaillées dans notre politique de remboursement.</p>
          </Section>
          <Section title="11. Limitation de responsabilité">
            <p>Le service est fourni « tel quel ». Dans les limites autorisées par la loi, notre responsabilité est limitée au montant effectivement payé pour l&apos;abonnement concerné.</p>
            <p>Nous ne sommes pas responsables des dommages indirects ni des interruptions dues à votre connexion Internet ou à votre matériel.</p>
          </Section>
          <Section title="12. Contenus et responsabilité de l&apos;utilisateur">
            <p>Il vous appartient de vous assurer que votre utilisation du service respecte la législation de votre pays de résidence.</p>
            <p>Toutes les marques, chaînes et contenus mentionnés restent la propriété de leurs titulaires respectifs.</p>
          </Section>
          <Section title="13. Droit applicable">
            <p>Les présentes conditions sont soumises au droit suisse, sous réserve des dispositions impératives de protection des consommateurs.</p>
          </Section>
          <Section title="14. Support et contact">
            <p>Notre canal WhatsApp officiel est le moyen privilégié pour contacter le service client et le support technique, disponible 24h/24 et 7j/7.</p>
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
