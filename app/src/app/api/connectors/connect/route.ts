import { NextResponse } from "next/server";
import { allowedUrl, defaultUrl, findConnector, startConnect } from "@/lib/connectors";
import { safePath } from "@/lib/safe-path";
import { currentUser, logEvent } from "@/lib/supabase";

// GET /api/connectors/connect?server=COROS[&url=…][&back=/]
// Envoie l'utilisateur sur la page d'autorisation de la marque (OAuth), avec SES identifiants.
export async function GET(req: Request) {
  const u = new URL(req.url);
  // Un lien venu d'un autre site ne doit pas pouvoir changer une connexion (CSRF).
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.redirect(new URL(`/connexions?erreur=${enc("Lien refusé : ouvre la connexion depuis urmate.")}`, req.url));
  }
  const back = safePath(u.searchParams.get("back"), "/connexions");
  const me = await currentUser();
  if (!me) return NextResponse.redirect(new URL("/connexion", req.url));
  const def = findConnector(u.searchParams.get("server") || "");
  if (!def) return NextResponse.redirect(new URL(`/connexions?erreur=${enc("Source inconnue.")}`, req.url));
  const url = (u.searchParams.get("url") || defaultUrl(def) || "").trim();
  if (!url) return NextResponse.redirect(new URL(`/connexions?adresse=${def.key}`, req.url));
  if (!allowedUrl(def, url)) {
    return NextResponse.redirect(new URL(`/connexions?adresse=${def.key}&erreur=${enc(`Adresse refusée : elle doit être sur le site de ${def.label}.`)}`, req.url));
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
