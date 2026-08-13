import Image from "next/image";
import { PhoneFrame } from "@/components/ui/PhoneFrame";

/** Capture réelle de l'app Wisp dans un bezel téléphone. */
export function AppScreenshot({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <PhoneFrame className={className} hideStatusBar>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="200px"
        className="object-cover object-top"
      />
    </PhoneFrame>
  );
}
