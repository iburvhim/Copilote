import { readFile } from "node:fs/promises";
import path from "node:path";
import { currentUser } from "@/lib/supabase";
import { planFor } from "@/lib/userplan";

// « / » : la bêta céro⁺ à l'identique, avec le plan de l'utilisateur connecté.
export const dynamic = "force-dynamic";

let template: string | null = null;
async function page(): Promise<string> {
  if (template && process.env.NODE_ENV === "production") return template;
  template = await readFile(path.join(process.cwd(), "beta", "dist", "app.html"), "utf8");
  return template;
}

const MARK = "<!--URMATE_BOOT-->";

export async function GET(req: Request) {
  const me = await currentUser();
  if (!me) return Response.redirect(new URL("/connexion", req.url), 302);
  const [html, { plan, source }] = await Promise.all([page(), planFor(me.sb, me.user)]);
  // Le plan embarqué dans le HTML sert tel quel pour le propriétaire ; sinon on injecte celui de l'utilisateur.
  const boot = {
    user: { id: me.user.id, email: me.user.email ?? null },
    retro: source === "embarque" ? null : plan,
  };
  const script = `<script>window.__URMATE__=${JSON.stringify(boot).replace(/</g, "\\u003c")};</script>`;
  return new Response(html.replace(MARK, script), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "same-origin",
    },
  });
}
