import { currentUser, supabaseAdmin } from "@/lib/supabase";

// /_blob/<id> : redirige vers une adresse signée de courte durée, seulement pour le propriétaire.
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const me = await currentUser();
  if (!me) return new Response("Non connecté", { status: 401 });
  if (!/^[a-f0-9]{32}$/.test(id)) return new Response("Introuvable", { status: 404 });
  const { data, error } = await supabaseAdmin().storage.from("urmate-assets").createSignedUrl(`${me.user.id}/${id}`, 3600);
  if (error || !data) return new Response("Introuvable", { status: 404 });
  return new Response(null, { status: 302, headers: { location: data.signedUrl, "cache-control": "private, max-age=3000" } });
}
