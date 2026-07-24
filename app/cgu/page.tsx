import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation — AshHero",
  description: "Conditions d'utilisation du site AshHero et de la liste d'attente.",
  alternates: { canonical: "/cgu" },
  robots: { index: true, follow: true },
};

export default function CguPage() {
  return (
    <LegalLayout title="Conditions générales d'utilisation">
      <p>
        AshHero est actuellement en accès anticipé : l&apos;application mobile n&apos;est pas
        encore disponible sur les stores. Les présentes conditions couvrent l&apos;usage de ce
        site vitrine et de la liste d&apos;attente. Des CGU dédiées à l&apos;application seront
        publiées avant son lancement.
      </p>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Objet</h2>
        <p className="mt-2">
          Ce site présente AshHero et permet de s&apos;inscrire à la liste d&apos;attente pour
          un accès anticipé. L&apos;inscription ne constitue ni un achat, ni un engagement
          contractuel de la part de l&apos;éditeur ou de l&apos;utilisateur.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Inscription à la liste d&apos;attente</h2>
        <p className="mt-2">
          L&apos;inscription se fait via une adresse email valide. Elle donne accès à des
          communications sur l&apos;avancement du lancement d&apos;AshHero. Tu peux te désinscrire
          à tout moment en nous contactant (voir les{" "}
          <a href="/mentions-legales" className="font-bold text-primary hover:underline">
            mentions légales
          </a>
          ).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Usage du site</h2>
        <p className="mt-2">
          Tu t&apos;engages à ne pas utiliser le formulaire d&apos;inscription à des fins
          abusives (spam, robots, fausses adresses) et à ne pas tenter de perturber le
          fonctionnement du site.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Avertissement santé</h2>
        <p className="mt-2">
          AshHero est un outil d&apos;accompagnement au sevrage tabagique basé sur la
          gamification. Il ne remplace pas un avis médical. En cas de dépendance sévère ou de
          besoin de suivi médical, consulte un professionnel de santé.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">Évolution des conditions</h2>
        <p className="mt-2">
          Ces conditions peuvent évoluer, notamment à l&apos;approche du lancement de
          l&apos;application. La version en vigueur est celle publiée sur cette page.
        </p>
      </section>
    </LegalLayout>
  );
}
