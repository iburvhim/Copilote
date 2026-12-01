import { callConnectorTool, ConnectorError, listConnectorTools } from "@/lib/connectors";
import { currentUser, fail, json, logEvent } from "@/lib/supabase";

export const maxDuration = 60;

// Relais des appels de la bêta céro⁺ vers les connecteurs de l'utilisateur.
// POST {server, tool, input} -> {content, structuredContent, payload}
// POST {server, list: true}  -> {tools}
export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const b = (await req.json().catch(() => ({}))) as { server?: string; tool?: string; input?: unknown; list?: boolean };
  if (!b.server) return fail("bad_request", "Serveur manquant.");
  const origin = new URL(req.url).origin;
  const t = Date.now();
  try {
    if (b.list) return json({ tools: await listConnectorTools(me.user.id, b.server, origin) });
    if (!b.tool) return fail("bad_request", "Outil manquant.");
    const r = await callConnectorTool(me.user.id, b.server, b.tool, b.input, origin);
    void logEvent(me.user.id, "connecteur", Date.now() - t, true, { server: b.server, tool: b.tool });
    return json(r);
  } catch (e) {
    const ce = e instanceof ConnectorError ? e : new ConnectorError("upstream_error", e instanceof Error ? e.message : "Erreur.");
    void logEvent(me.user.id, "connecteur", Date.now() - t, false, { server: b.server, tool: b.tool, code: ce.code });
    const status = ce.code === "server_not_connected" || ce.code === "needs_reauth" ? 409 : 502;
    return json({ code: ce.code, server: b.server, message: ce.message, result: ce.result, retryable: ce.code === "upstream_error" }, status);
  }
}
