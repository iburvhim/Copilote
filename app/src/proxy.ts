import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Chemins accessibles sans être connecté.
const PUBLIC = [/^\/connexion$/, /^\/api\/signup$/, /^\/auth\//, /^\/api\/claude\//, /^\/manifest\.webmanifest$/, /^\/icon/, /^\/apple-touch-icon/, /^\/favicon/];

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    if (req.nextUrl.pathname === "/configuration") return res;
    return NextResponse.redirect(new URL("/configuration", req.url));
  }
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await sb.auth.getUser();
  const path = req.nextUrl.pathname;
  if (!data.user && !PUBLIC.some((r) => r.test(path))) {
    if (path.startsWith("/api/")) {
      return NextResponse.json({ code: "session_expired", message: "Connecte-toi pour continuer." }, { status: 401 });
    }
    const to = new URL("/connexion", req.url);
    if (path !== "/") to.searchParams.set("suite", path + req.nextUrl.search);
    return NextResponse.redirect(to);
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|urmate-shim\\.js|qs\\.css|qs\\.js|um-bundle\\.js|premium\\.js|sport\\.js|ef-proto\\.js|robots\\.txt).*)"],
};
