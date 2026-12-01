import { currentUser, fail, json } from "@/lib/supabase";
import { PLAN_COLL } from "@/lib/plan";

// Stockage de la bêta céro⁺ : toutes les collections de l'utilisateur en un seul appel,
// puis une écriture par document. Les règles RLS garantissent que chacun ne touche qu'à ses données.

const NAME = /^[A-Za-z0-9_\-]{1,64}$/;
const MAX_DOC = 900_000; // octets par document

export async function GET() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const out: Record<string, Record<string, unknown>> = {};
  const page = 1000;
  for (let from = 0; ; from += page) {
    const { data, error } = await me.sb
      .from("um_docs")
      .select("coll,id,data")
      .eq("user_id", me.user.id)
      .neq("coll", PLAN_COLL)
      .order("coll")
      .order("id")
      .range(from, from + page - 1);
    if (error) return fail("unavailable", error.message, 503);
    for (const r of data ?? []) (out[r.coll] ??= {})[r.id] = r.data;
    if (!data || data.length < page) break;
  }
  return json({ collections: out, at: Date.now() });
}

export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  let body: { op?: string; coll?: string; id?: string; data?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("invalid_argument", "Corps JSON invalide.");
  }
  const { op, coll, id, data } = body;
  if (!coll || !id || !NAME.test(coll) || id.length > 200 || coll === PLAN_COLL) return fail("invalid_argument", "Collection ou identifiant invalide.");
  if (op === "delete") {
    const { error } = await me.sb.from("um_docs").delete().eq("user_id", me.user.id).eq("coll", coll).eq("id", id);
    return error ? fail("unavailable", error.message, 503) : json({ ok: true });
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return fail("invalid_argument", "Le document doit être un objet.");
  if (JSON.stringify(data).length > MAX_DOC) return fail("resource_exhausted", "Document trop volumineux.");
  if (op === "set") {
    const { error } = await me.sb
      .from("um_docs")
      .upsert({ user_id: me.user.id, coll, id, data, updated_at: new Date().toISOString() });
    return error ? fail("unavailable", error.message, 503) : json({ ok: true });
  }
  if (op === "update") {
    const { error } = await me.sb.rpc("um_docs_merge", { p_coll: coll, p_id: id, p_patch: data });
    return error ? fail("unavailable", error.message, 503) : json({ ok: true });
  }
  return fail("invalid_argument", "Opération inconnue.");
}
