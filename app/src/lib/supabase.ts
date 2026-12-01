import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { cookies } from "next/headers";

function env(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Variable d'environnement manquante : ${name}`);
  return v;
}

export const SUPABASE_URL = () => env("NEXT_PUBLIC_SUPABASE_URL");
export const SUPABASE_ANON = () => env("NEXT_PUBLIC_SUPABASE_ANON_KEY");

/** Client lié à la session de l'utilisateur (cookies) : soumis aux règles RLS. */
export async function supabaseUser(): Promise<SupabaseClient> {
  const store = await cookies();
  return createServerClient(SUPABASE_URL(), SUPABASE_ANON(), {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          /* appelé depuis un rendu serveur : le middleware rafraîchit déjà la session */
        }
      },
    },
  });
}

/** Client serveur avec la clé service : uniquement pour les tables fermées au navigateur. */
let admin: SupabaseClient | null = null;
export function supabaseAdmin(): SupabaseClient {
  if (!admin) {
    admin = createClient(SUPABASE_URL(), env("SUPABASE_SERVICE_ROLE_KEY"), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return admin;
}

/** Utilisateur connecté, ou null. */
export async function currentUser(): Promise<{ user: User; sb: SupabaseClient } | null> {
  const sb = await supabaseUser();
  const { data } = await sb.auth.getUser();
  return data.user ? { user: data.user, sb } : null;
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export function fail(code: string, message: string, status = 400): Response {
  return json({ code, message }, status);
}

/** Journal technique : jamais le contenu des données de santé. */
export async function logEvent(userId: string | null, kind: string, ms: number, ok: boolean, detail?: Record<string, unknown>) {
  try {
    await supabaseAdmin().from("um_logs").insert({ user_id: userId, kind, ms, ok, detail: detail ?? null });
  } catch {
    /* le journal ne doit jamais casser l'app */
  }
}
