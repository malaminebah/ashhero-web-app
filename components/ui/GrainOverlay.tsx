/**
 * Grain premium en overlay fixe — casse le à-plat numérique sans jamais
 * repeindre le fond : bruit SVG figé (pas de canvas, pas de coût GPU par
 * frame), pointer-events-none, mix-blend-overlay pour rester lisible sur
 * les zones claires (Flow) comme sombres (Game).
 */
const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-overlay"
      style={{ backgroundImage: NOISE_SVG, backgroundRepeat: "repeat" }}
    />
  );
}
