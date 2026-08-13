import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Wisp",
  description: "Comment Wisp collecte et protège tes données sur ce site.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: true, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <p>
        Ce site collecte le minimum de données nécessaires à son fonctionnement : ton email, si
        tu choisis de rejoindre la liste d&apos;attente. Aucun cookie de suivi ni traceur
        publicitaire n&apos;est utilisé sur ce site à ce jour.
      </p>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Donnée collectée</h2>
        <p className="mt-2">
          Le formulaire de liste d&apos;attente collecte uniquement ton adresse email. Elle nous
          est transmise par email via{" "}
          <a
            href="https://resend.com"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-primary hover:underline"
          >
            Resend
          </a>
          , notre prestataire d&apos;envoi d&apos;emails, qui agit en tant que sous-traitant.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Finalité et base légale</h2>
        <p className="mt-2">
          Ton email sert uniquement à t&apos;informer du lancement d&apos;Wisp et, si tu le
          souhaites, à t&apos;accorder un accès anticipé. La base légale est ton consentement,
          donné en soumettant le formulaire.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Durée de conservation</h2>
        <p className="mt-2">
          Ton email est conservé jusqu&apos;au lancement de l&apos;application ou jusqu&apos;à
          ta demande de suppression, selon ce qui arrive en premier.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Tes droits</h2>
        <p className="mt-2">
          Conformément au RGPD, tu disposes d&apos;un droit d&apos;accès, de rectification et de
          suppression de ton email. Pour l&apos;exercer, contacte-nous via les coordonnées
          indiquées dans les{" "}
          <a href="/mentions-legales" className="font-bold text-primary hover:underline">
            mentions légales
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
