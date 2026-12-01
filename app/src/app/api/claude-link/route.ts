import { createLink } from "@/lib/claude-mcp";
import { currentUser, fail, json, supabaseAdmin } from "@/lib/supabase";

// Crée (ou remplace) le lien secret à coller dans Claude comme connecteur personnalisé.
export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const token = await createLink(me.user.id);
  return json({ url: `${new URL(req.url).origin}/api/claude/${token}/mcp` });
}

export async function DELETE() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  await supabaseAdmin().from("um_claude_links").delete().eq("user_id", me.user.id);
  return json({ ok: true });
}

export async function GET() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  const { data } = await supabaseAdmin().from("um_claude_links").select("created_at,last_used").eq("user_id", me.user.id).maybeSingle();
  return json({ active: !!data, createdAt: data?.created_at ?? null, lastUsed: data?.last_used ?? null });
}
