import { NextResponse } from "next/server";
import { defaultUrl, findConnector, startConnect } from "@/lib/connectors";
import { currentUser, logEvent } from "@/lib/supabase";

// GET /api/connectors/connect?server=COROS[&url=…][&back=/]
// Envoie l'utilisateur sur la page d'autorisation de la marque (OAuth), avec SES identifiants.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const back = safeBack(u.searchParams.get("back"));
  const me = await currentUser();
  if (!me) return NextResponse.redirect(new URL("/connexion", req.url));
  const def = findConnector(u.searchParams.get("server") || "");
  if (!def) return NextResponse.redirect(new URL(`/connexions?erreur=${enc("Source inconnue.")}`, req.url));
  const url = (u.searchParams.get("url") || defaultUrl(def) || "").trim();
  if (!/^https:\/\/[^\s]+$/.test(url)) {
    return NextResponse.redirect(new URL(`/connexions?adresse=${def.key}`, req.url));
  }
  const t = Date.now();
  try {
    const cookieBack = back;
    const r = await startConnect(me.user.id, def.key, url, u.origin);
    void logEvent(me.user.id, "connecteur.debut", Date.now() - t, true, { server: def.key });
    const res = NextResponse.redirect(r.redirect ?? new URL(`${cookieBack}${cookieBack.includes("?") ? "&" : "?"}connecte=${def.key}`, req.url));
    res.cookies.set("urmate_back", cookieBack, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 900 });
    return res;
  } catch (e) {
    void logEvent(me.user.id, "connecteur.debut", Date.now() - t, false, { server: def.key });
    const msg = `${def.label} : connexion impossible (${e instanceof Error ? e.message : "erreur"}).`;
    return NextResponse.redirect(new URL(`/connexions?erreur=${enc(msg)}`, req.url));
  }
}

function enc(s: string) {
  return encodeURIComponent(s.slice(0, 300));
}
function safeBack(b: string | null) {
  return b && b.startsWith("/") && !b.startsWith("//") ? b : "/connexions";
}
