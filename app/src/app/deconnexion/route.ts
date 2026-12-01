import { NextResponse } from "next/server";
import { supabaseUser } from "@/lib/supabase";

export async function POST(req: Request) {
  const sb = await supabaseUser();
  await sb.auth.signOut();
  return NextResponse.redirect(new URL("/connexion", req.url), 303);
}
