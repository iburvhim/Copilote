import { CONNECTORS, defaultUrl, listRows } from "@/lib/connectors";
import { currentUser, fail, json } from "@/lib/supabase";

// État des connexions de l'utilisateur (jamais les jetons).
export async function GET() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const rows = await listRows(me.user.id);
  return json({
    connectors: CONNECTORS.map((c) => {
      const r = rows.find((x) => x.server === c.key);
      return {
        key: c.key,
        label: c.label,
        what: c.what,
        url: r?.url ?? defaultUrl(c) ?? null,
        connected: !!r?.tokens,
        connectedAt: r?.connected_at ?? null,
      };
    }),
  });
}
