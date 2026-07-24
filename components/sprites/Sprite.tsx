/**
 * Accès typé aux symbols du sprite AshHero (voir SpriteDefs.tsx).
 * Les viewBox reprennent celles du fichier de référence pour garder
 * les proportions exactes des personnages.
 */
type HeroPose = "idle" | "breathe" | "attack" | "hurt" | "victory" | "death";
type BossPose = "idle" | "attack" | "hurt";
export type IconName =
  | "lungs"
  | "drop"
  | "pad"
  | "bolt"
  | "lock"
  | "shield"
  | "home"
  | "swords"
  | "user"
  | "coin"
  | "crown"
  | "gem";

const heroViewBox: Record<HeroPose, string> = {
  idle: "0 0 140 170",
  breathe: "0 0 140 170",
  attack: "0 0 150 170",
  hurt: "0 0 140 170",
  victory: "0 0 140 175",
  death: "0 0 160 120",
};

const bossViewBox: Record<BossPose, string> = {
  idle: "0 0 170 170",
  attack: "0 0 200 170",
  hurt: "0 0 170 170",
};

type SpriteProps = {
  width: number;
  height: number;
  className?: string;
  /** Description pour lecteurs d'écran ; omis = décoratif (aria-hidden). */
  label?: string;
};

function a11y(label?: string) {
  return label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const };
}

export function Hero({ pose, width, height, className, label }: SpriteProps & { pose: HeroPose }) {
  return (
    <svg width={width} height={height} viewBox={heroViewBox[pose]} className={className} {...a11y(label)}>
      <use href={`#h-${pose}`} />
    </svg>
  );
}

export function Boss({ pose, width, height, className, label }: SpriteProps & { pose: BossPose }) {
  return (
    <svg width={width} height={height} viewBox={bossViewBox[pose]} className={className} {...a11y(label)}>
      <use href={`#b-${pose}`} />
    </svg>
  );
}

export function Icon({
  name,
  size = 20,
  className,
  label,
}: {
  name: IconName;
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...a11y(label)}>
      <use href={`#ic-${name}`} />
    </svg>
  );
}
