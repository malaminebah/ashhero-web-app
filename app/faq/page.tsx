import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "FAQ — AshHero",
  description: "Les réponses aux questions les plus fréquentes sur AshHero.",
  alternates: { canonical: "/faq" },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    q: "AshHero, c'est quoi exactement ?",
    a: "Une app mobile de sevrage tabagique qui transforme chaque envie de fumer en combat RPG. Tu vois L'Envie comme un boss avec une barre de vie, et tu la fais baisser avec de vraies actions.",
  },
  {
    q: "Concrètement, que se passe-t-il pendant une envie ?",
    a: "Une notification détecte le moment critique et le combat s'ouvre. Tu choisis une action réelle — respirer, boire de l'eau, marcher deux minutes — et chacune inflige de vrais dégâts à L'Envie, affichés en direct.",
  },
  {
    q: "Est-ce que ça remplace un suivi médical ?",
    a: "Non. AshHero est un outil d'accompagnement, pas un traitement. En cas de dépendance sévère ou de besoin de suivi, un professionnel de santé reste la meilleure ressource.",
  },
  {
    q: "Et si je craque un jour ?",
    a: "Ta progression reste visible même après une rechute — niveaux, badges et séries ne repartent pas de zéro pour autant. Un boss qui gagne un round n'efface pas les précédents.",
  },
  {
    q: "Quand l'app sera-t-elle disponible ?",
    a: "AshHero arrive sur iOS et Android. La liste d'attente donne un accès anticipé dès l'ouverture — inscris-toi pour être prévenu en premier.",
  },
  {
    q: "Est-ce gratuit ?",
    a: "Le cœur du jeu (combats, progression, niveaux) est gratuit. Une version Premium ajoutera des attaques spéciales, des arènes exclusives et des statistiques avancées.",
  },
  {
    q: "Rejoindre la liste d'attente m'engage à quelque chose ?",
    a: "Non. Ton email sert uniquement à te prévenir du lancement — voir la politique de confidentialité pour le détail.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <LegalLayout title="Questions fréquentes">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="flex flex-col gap-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-card bg-flow-surface p-5"
            style={{ border: "1px solid #f0eaff" }}
          >
            <summary className="cursor-pointer list-none text-[15px] font-extrabold text-ink marker:content-none">
              <span className="flex items-center justify-between gap-4">
                {item.q}
                <span aria-hidden className="text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{item.a}</p>
          </details>
        ))}
      </div>
    </LegalLayout>
  );
}
