import Image from "next/image";
import { Magnetic } from "@/components/ui/Magnetic";

const stores = [
  { src: "/badges/apple-app-store.png", alt: "Télécharger sur l'App Store", width: 514, height: 171 },
  { src: "/badges/google-play.png", alt: "Disponible sur Google Play", width: 496, height: 162 },
] as const;

/**
 * Badges officiels App Store / Google Play. L'app n'est pas encore publiée :
 * badges assourdis (grayscale) plutôt que des liens morts, avec un tooltip
 * natif "bientôt disponible" pour rester honnête sur l'état de sortie.
 */
export function StoreBadges() {
  return (
    <div className="flex items-center gap-6">
      {stores.map((store) => (
        <Magnetic key={store.src} strength={0.25}>
          <span
            title="Bientôt disponible"
            className="flex h-11 items-center justify-center opacity-70 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0"
          >
            <Image
              src={store.src}
              alt={store.alt}
              width={store.width}
              height={store.height}
              className="h-11 w-auto object-contain"
            />
          </span>
        </Magnetic>
      ))}
    </div>
  );
}
