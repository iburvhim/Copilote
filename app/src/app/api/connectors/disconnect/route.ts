import { findConnector, removeRow } from "@/lib/connectors";
import { currentUser, fail, json } from "@/lib/supabase";

export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const { server } = (await req.json().catch(() => ({}))) as { server?: string };
  const def = findConnector(server || "");
  if (!def) return fail("bad_request", "Source inconnue.");
  await removeRow(me.user.id, def.key);
  return json({ ok: true });
}
