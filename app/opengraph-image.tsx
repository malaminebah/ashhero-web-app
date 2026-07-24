import { ImageResponse } from "next/og";

export const alt = "AshHero — transforme ton arrêt du tabac en boss fight";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image OG générée au build — palette Game du design system. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(168,85,247,.35), transparent 55%), radial-gradient(circle at 75% 70%, rgba(34,197,94,.2), transparent 50%), linear-gradient(#08000f, #08000f)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 800, color: "#9B87F5" }}>ashhero</div>
        <div style={{ fontSize: 72, fontWeight: 900, textAlign: "center", maxWidth: 1000, lineHeight: 1.1 }}>
          Transforme ton arrêt en boss fight
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: "#3b2000",
            background: "linear-gradient(180deg,#fcd34d,#fbbf24)",
            padding: "16px 44px",
            borderRadius: 999,
          }}
        >
          Rejoins la guilde
        </div>
      </div>
    ),
    size,
  );
}
