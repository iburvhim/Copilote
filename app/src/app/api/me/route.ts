import { currentUser, fail, json } from "@/lib/supabase";

export async function GET() {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  return json({ id: me.user.id, email: me.user.email });
}
