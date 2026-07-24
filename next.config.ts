import type { NextConfig } from "next";

/**
 * CSP : 'unsafe-inline' est requis pour les scripts d'hydratation Next
 * et les styles inline (Framer Motion anime via style="") ;
 * connect-src autorise uniquement Formspree pour la waitlist.
 *
 * 'unsafe-eval' n'est ajouté qu'en développement : Next/React s'appuie
 * sur eval() pour le HMR et le debug. En production React n'utilise
 * jamais eval(), donc on garde la CSP stricte (pas d'affaiblissement).
 */
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
