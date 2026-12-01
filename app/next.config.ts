import type { NextConfig } from "next";

const config: NextConfig = {
  // La page céro⁺ générée est lue sur disque par la route « / » : on l'embarque dans la fonction.
  outputFileTracingIncludes: { "/": ["./beta/dist/**"], "/api/claude/**": ["./beta/dist/retro-owner.json"] },
  // Les fichiers de la bêta sont servis sous /_blob/<id> : même adresse qu'avant.
  async rewrites() {
    return [{ source: "/_blob/:id", destination: "/api/blob/:id" }];
  },
  poweredByHeader: false,
};

export default config;
