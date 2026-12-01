import type { NextConfig } from "next";

const config: NextConfig = {
  // La page céro⁺ générée est lue sur disque par la route « / » : on l'embarque dans la fonction.
  outputFileTracingIncludes: { "/": ["./beta/dist/**"], "/api/claude/**": ["./beta/dist/retro-owner.json"] },
  // Les fichiers de la bêta sont servis sous /_blob/<id> : même adresse qu'avant.
  async rewrites() {
    return [{ source: "/_blob/:id", destination: "/api/blob/:id" }];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "same-origin" },
      ],
    }];
  },
  poweredByHeader: false,
};

export default config;
