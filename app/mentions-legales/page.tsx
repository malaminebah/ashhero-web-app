import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Mentions légales — AshHero",
  description: "Éditeur, hébergement et contact du site AshHero.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions légales">
      <p>
        <strong className="font-extrabold text-ink">
          À compléter avant mise en production
        </strong>{" "}
        — les informations ci-dessous sont des repères de structure ; elles doivent être
        remplacées par l&apos;identité légale réelle de l&apos;éditeur avant publication.
      </p>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Éditeur du site</h2>
        <p className="mt-2">
          [Raison sociale à compléter], [forme juridique — ex. SAS, auto-entreprise].
          <br />
          Siège social : [adresse à compléter].
          <br />
          SIRET : [à compléter] · Directeur de la publication : [à compléter].
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Contact</h2>
        <p className="mt-2">
          Pour toute question sur AshHero ou ce site : [email de contact à compléter].
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Hébergement</h2>
        <p className="mt-2">
          Ce site est hébergé par [hébergeur à compléter — ex. Vercel Inc., 340 S Lemon Ave
          #4133, Walnut, CA 91789, États-Unis].
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Propriété intellectuelle</h2>
        <p className="mt-2">
          L&apos;ensemble des éléments de ce site (textes, illustrations, personnages Ash et
          L&apos;Envie, identité visuelle) est la propriété de l&apos;éditeur. Toute
          reproduction sans autorisation est interdite.
        </p>
      </section>
    </LegalLayout>
  );
}
