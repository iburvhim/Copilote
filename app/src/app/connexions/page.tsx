import { redirect } from "next/navigation";
import { CONNECTORS, defaultUrl, listRows } from "@/lib/connectors";
import { currentUser, supabaseAdmin } from "@/lib/supabase";
import Access from "./access";

export const metadata = { title: "Mes accès · urmate." };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const me = await currentUser();
  if (!me) redirect("/connexion?suite=/connexions");
  const sp = await searchParams;
  const rows = await listRows(me.user.id);
  const { data: link } = await supabaseAdmin().from("um_claude_links").select("created_at,last_used").eq("user_id", me.user.id).maybeSingle();
  const connectors = CONNECTORS.map((c) => {
    const r = rows.find((x) => x.server === c.key);
    return { key: c.key, label: c.label, what: c.what, url: r?.url ?? defaultUrl(c) ?? "", connected: !!r?.tokens };
  });
  return (
    <main className="wrap">
      <div className="head">
        <a className="back" href="/">
          ‹ urmate.
        </a>
        <span className="eyebrow">Mes accès</span>
      </div>
      <Access
        email={me.user.email ?? ""}
        connectors={connectors}
        claudeLinkActive={!!link}
        claudeLastUsed={link?.last_used ?? null}
        flash={{ ok: sp.connecte ?? null, error: sp.erreur ?? null, ask: sp.adresse ?? null }}
      />
    </main>
  );
}
