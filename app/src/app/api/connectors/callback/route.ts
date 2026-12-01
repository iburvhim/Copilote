import { NextResponse, type NextRequest } from "next/server";
import { finishConnect } from "@/lib/connectors";
import { safePath } from "@/lib/safe-path";
import { currentUser, logEvent } from "@/lib/supabase";

// Retour de la page d'autorisation de la marque.
export async function GET(req: NextRequest) {
  const u = new URL(req.url);
  const back = safePath(req.cookies.get("urmate_back")?.value, "/connexions");
  const sep = back.includes("?") ? "&" : "?";
  const me = await currentUser();
  if (!me) return NextResponse.redirect(new URL("/connexion", req.url));
  const err = u.searchParams.get("error");
  const code = u.searchParams.get("code");
  const state = u.searchParams.get("state");
  if (err || !code || !state) {
    return NextResponse.redirect(new URL(`/connexions?erreur=${encodeURIComponent("Autorisation annulée.")}`, req.url));
  }
  const t = Date.now();
  try {
    const server = await finishConnect(me.user.id, state, code, u.origin);
    void logEvent(me.user.id, "connecteur.fin", Date.now() - t, true, { server });
    const res = NextResponse.redirect(new URL(`${back}${sep}connecte=${encodeURIComponent(server)}`, req.url));
    res.cookies.delete("urmate_back");
    return res;
  } catch (e) {
    void logEvent(me.user.id, "connecteur.fin", Date.now() - t, false);
    const msg = e instanceof Error ? e.message : "Connexion impossible.";
    return NextResponse.redirect(new URL(`/connexions?erreur=${encodeURIComponent(msg.slice(0, 300))}`, req.url));
  }
}
