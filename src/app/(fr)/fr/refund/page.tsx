import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { BASE_URL, buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Politique de remboursement",
  description:
    "Garantie 1 jour : si le service ne fonctionne pas sur votre appareil, vous êtes intégralement remboursé. Conditions, procédure et délais de traitement.",
  alternates: buildAlternates("/fr/refund/", "/refund/", "/fr/refund/"),
  openGraph: {
    title: "Politique de remboursement",
    description:
      "Garantie 1 jour : si le service ne fonctionne pas sur votre appareil, vous êtes intégralement remboursé. Conditions, procédure et délais de traitement.",
    url: `${BASE_URL}/fr/refund/`,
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

export default function RefundPageFr() {
  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-10">
          <h1 className="mb-2 text-4xl font-black text-[var(--color-text-primary)]">
            Politique de remboursement
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">Dernière mise à jour : Septembre 2026</p>
        </header>

        <p className="mb-8 text-base leading-relaxed text-[var(--color-text-secondary)]">
          Le service doit fonctionner chez vous, sur votre propre matériel. Si ce n&apos;est pas le cas, vous êtes remboursé intégralement.
        </p>

        {/* Headline guarantee */}
        <div className="mb-8 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#25D366]" />
            <div>
              <h2 className="mb-1 text-lg font-bold text-white">Garantie 1 jour — remboursement intégral</h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Si le service ne fonctionne pas sur votre appareil, vous disposez d&apos;un délai de 1 jour (24 heures) à compter de l&apos;activation de vos identifiants pour demander un remboursement complet. Aucuns frais ne sont retenus.
              </p>
            </div>
          </div>
        </div>

        <div className="card-glass rounded-2xl p-8">
          <Section title="1. La garantie en bref">
            <p>Après l&apos;activation de votre abonnement, vous disposez de 24 heures pour vérifier que le service fonctionne parfaitement sur votre appareil.</p>
            <p>Si le service ne fonctionne pas sur votre matériel durant ce délai et que notre équipe technique n&apos;a pas pu résoudre le problème, vous recevez le remboursement intégral du montant payé.</p>
          </Section>
          <Section title="2. Conditions d&apos;éligibilité">
            <p>La demande doit être effectuée dans les 24 heures suivant l&apos;activation de vos identifiants.</p>
            <p>Vous devez nous avoir permis d&apos;intervenir : notre équipe doit pouvoir tenter une solution (changement de serveur, autre application, vérification des réglages).</p>
            <p>Le dysfonctionnement doit provenir du service lui-même et non d&apos;une cause externe telle qu&apos;une connexion Internet insuffisante ou un appareil défectueux.</p>
          </Section>
          <Section title="3. Comment demander un remboursement">
            <p>Écrivez-nous sur WhatsApp en indiquant le nom de la commande, la date d&apos;activation, l&apos;appareil et l&apos;application utilisés ainsi qu&apos;une brève description du problème.</p>
            <p>Une capture d&apos;écran ou une courte vidéo accélère considérablement le traitement.</p>
          </Section>
          <Section title="4. Délai de traitement">
            <p>Les demandes sont examinées sous 24 à 48 heures. Après validation, le montant est remboursé via le moyen de paiement d&apos;origine.</p>
            <p>Le délai d&apos;apparition sur votre compte dépend de votre banque ou de PayPal, généralement de 3 à 10 jours ouvrables.</p>
          </Section>
          <Section title="5. Cas non éligibles">
            <p>Les demandes effectuées plus de 24 heures après l&apos;activation.</p>
            <p>Les comptes suspendus pour partage d&apos;identifiants, tentative de revente ou utilisation abusive.</p>
            <p>Les problèmes liés exclusivement à votre connexion Internet, votre opérateur ou un appareil défectueux.</p>
            <p>L&apos;indisponibilité temporaire d&apos;une chaîne isolée, le catalogue évoluant selon les sources.</p>
            <p>Le refus de laisser notre support technique tenter de résoudre le problème.</p>
          </Section>
          <Section title="6. Après les premières 24 heures">
            <p>Passé ce délai, l&apos;abonnement n&apos;est plus remboursable, mais vous restez accompagné : notre support est disponible 24/7 pour résoudre tout souci technique, changer de serveur ou reconfigurer votre application sans frais supplémentaires.</p>
          </Section>
          <Section title="7. Tester avant d&apos;acheter">
            <p>Pour éviter toute mauvaise surprise, nous proposons un test gratuit avant achat. Nous vous recommandons vivement de l&apos;utiliser afin de vérifier la compatibilité avec votre appareil.</p>
          </Section>
          <Section title="8. Contact">
            <p>Toutes les demandes de remboursement passent par notre canal WhatsApp officiel, joignable 24h/24 et 7j/7.</p>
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
