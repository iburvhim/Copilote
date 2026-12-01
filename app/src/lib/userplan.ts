import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SupabaseClient } from "@supabase/supabase-js";
import { emptyPlan, readPlan, RetroZ, type Retro } from "./plan";

// Le plan embarqué dans céro⁺ est celui de Brama : il reste le plan par défaut
// du compte propriétaire (URMATE_OWNER_EMAIL) tant qu'aucun plan n'est enregistré.
let ownerPlan: Retro | null | undefined;
async function embeddedPlan(): Promise<Retro | null> {
  if (ownerPlan !== undefined) return ownerPlan;
  try {
    const raw = await readFile(path.join(process.cwd(), "beta", "dist", "retro-owner.json"), "utf8");
    const p = RetroZ.safeParse(JSON.parse(raw));
    ownerPlan = p.success ? p.data : null;
  } catch {
    ownerPlan = null;
  }
  return ownerPlan;
}

export function isOwner(email: string | undefined | null): boolean {
  const owners = (process.env.URMATE_OWNER_EMAIL || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return !!email && owners.includes(email.toLowerCase());
}

/** Plan affiché pour cet utilisateur : enregistré, sinon embarqué (propriétaire), sinon vide. */
export async function planFor(sb: SupabaseClient, user: { id: string; email?: string | null }): Promise<{ plan: Retro; source: "enregistre" | "embarque" | "vide" }> {
  const saved = await readPlan(sb, user.id);
  if (saved) return { plan: saved, source: "enregistre" };
  if (isOwner(user.email)) {
    const e = await embeddedPlan();
    if (e) return { plan: e, source: "embarque" };
  }
  return { plan: emptyPlan(), source: "vide" };
}

/** Index de semaine et de jour (0 = lundi) d'une date dans le plan, ou null si hors plan. */
export function locate(plan: Retro, date: string): { w: number; d: number } | null {
  const start = Date.parse(plan.start + "T00:00:00Z");
  const t = Date.parse(date + "T00:00:00Z");
  if (Number.isNaN(start) || Number.isNaN(t)) return null;
  const days = Math.round((t - start) / 86_400_000);
  if (days < 0) return null;
  const w = Math.floor(days / 7);
  if (w >= plan.weeks.length) return null;
  return { w, d: days % 7 };
}

export function addDays(iso: string, n: number): string {
  const t = new Date(iso + "T00:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}

export function todayParis(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
