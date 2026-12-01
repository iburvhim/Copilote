import { randomUUID } from "node:crypto";
import { currentUser, fail, json, supabaseAdmin } from "@/lib/supabase";

// Fichiers (photos de posture, captures, PDF) : bucket privé, un dossier par utilisateur.
// Le navigateur envoie le fichier directement à Supabase via une adresse signée (pas de limite Vercel).
const TYPES = /^(image\/(png|jpeg|webp|gif|heic|heif|svg\+xml)|video\/(mp4|quicktime|webm)|application\/(pdf|json)|text\/(plain|csv|markdown))$/;
const MAX = 20 * 1024 * 1024;

export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const { contentType, size } = (await req.json().catch(() => ({}))) as { contentType?: string; size?: number };
  const type = String(contentType || "application/octet-stream").split(";")[0].trim().toLowerCase();
  if (!TYPES.test(type)) return fail("unsupported_type", "Type de fichier non pris en charge.");
  if (!size || size > MAX) return fail("too_large", "Fichier trop lourd (20 Mo maximum).");
  const id = randomUUID().replace(/-/g, "");
  const path = `${me.user.id}/${id}`;
  const { data, error } = await supabaseAdmin().storage.from("urmate-assets").createSignedUploadUrl(path);
  if (error || !data) return fail("unavailable", error?.message ?? "Envoi impossible.", 503);
  return json({ id, path, signedUrl: data.signedUrl, token: data.token, url: `/_blob/${id}`, contentType: type });
}

export async function GET() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const { data, error } = await supabaseAdmin().storage.from("urmate-assets").list(me.user.id, { limit: 1000 });
  if (error) return fail("unavailable", error.message, 503);
  const assets = (data ?? []).map((f) => ({
    id: f.name,
    url: `/_blob/${f.name}`,
    sizeBytes: (f.metadata as { size?: number } | null)?.size ?? 0,
    contentType: (f.metadata as { mimetype?: string } | null)?.mimetype ?? "application/octet-stream",
    createdAt: f.created_at,
  }));
  return json({ assets, usage: { count: assets.length, bytes: assets.reduce((s, a) => s + a.sizeBytes, 0) } });
}

export async function DELETE(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[a-f0-9]{32}$/.test(id)) return fail("invalid_argument", "Identifiant invalide.");
  const { error } = await supabaseAdmin().storage.from("urmate-assets").remove([`${me.user.id}/${id}`]);
  return error ? fail("unavailable", error.message, 503) : json({ ok: true });
}
