import type { ReactNode } from "react";

/**
 * Bezel de téléphone réutilisable pour montrer un vrai aperçu de l'app
 * (pas une capture statique) : les écrans à l'intérieur sont construits
 * avec les mêmes tokens et sprites que le reste du site.
 */
export function PhoneFrame({
  children,
  statusColor = "#fff",
  hideStatusBar = false,
  className = "",
}: {
  children: ReactNode;
  statusColor?: string;
  hideStatusBar?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative h-[420px] w-[200px] shrink-0 overflow-hidden rounded-[32px] border-[6px] border-[#0a0a0a] ${className}`}
      style={{ boxShadow: "var(--shadow-frame)" }}
    >
      {!hideStatusBar && (
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 pt-2 text-[10px] font-extrabold"
          style={{ color: statusColor }}
        >
          <span>9:41</span>
          <span>●●●</span>
        </div>
      )}
      {children}
    </div>
  );
}
