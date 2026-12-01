import { fail, json, supabaseAdmin } from "@/lib/supabase";

// Création de compte e-mail + mot de passe, sans e-mail de confirmation
// (la base est partagée : ses e-mails renvoient vers une autre app).
export async function POST(req: Request) {
  const { email, password } = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const e = String(email || "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return fail("invalid_email", "Adresse e-mail invalide.");
  if (!password || password.length < 8) return fail("weak_password", "Mot de passe : 8 caractères minimum.");
  const { error } = await supabaseAdmin().auth.admin.createUser({ email: e, password, email_confirm: true });
  if (error) {
    const exists = /already|registered|exists/i.test(error.message);
    return fail(exists ? "exists" : "unavailable", exists ? "Un compte existe déjà avec cette adresse : connecte-toi." : "Création impossible, réessaie.", exists ? 409 : 503);
  }
  return json({ ok: true });
}
