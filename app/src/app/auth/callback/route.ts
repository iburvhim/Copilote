import { NextResponse } from "next/server";
import { supabaseUser } from "@/lib/supabase";

// Retour du lien magique reçu par e-mail.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const code = u.searchParams.get("code");
  const s = u.searchParams.get("suite") || "/";
  const suite = s.startsWith("/") && !s.startsWith("//") ? s : "/";
  if (code) {
    const sb = await supabaseUser();
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(suite, req.url));
  }
  return NextResponse.redirect(new URL(`/connexion?erreur=${encodeURIComponent("Lien expiré. Demande un nouveau lien.")}`, req.url));
}
