// Plan d'entraînement (structure « RETRO » de la bêta céro⁺) : un plan par utilisateur.
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

export const DayZ = z.object({
  t: z.string(), // texte de la séance
  k: z.union([z.literal(0), z.literal(1)]).or(z.number()), // 1 = séance clé
  y: z.string(), // type : vma, seuil, ef, force, course, natation, velo, off
  s: z.string().default(""), // statut (✓, ~, ✗ ou vide)
});
export const WeekZ = z.object({
  ph: z.string(), // phase
  fo: z.string(), // focus
  in: z.number(), // intensité 1 à 5
  ke: z.string(), // séance clé
  vo: z.number(), // volume (km)
  ev: z.string().default(""), // événement
  d: z.array(DayZ).length(7),
});
export const RetroZ = z.object({
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), // un lundi
  weeks: z.array(WeekZ).min(1).max(104),
});
export type Retro = z.infer<typeof RetroZ>;

export const PLAN_COLL = "_urmate";
export const PLAN_ID = "retro";

function mondayOf(d: Date): string {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dow = (x.getUTCDay() + 6) % 7;
  x.setUTCDate(x.getUTCDate() - dow);
  return x.toISOString().slice(0, 10);
}

/** Plan vide pour un nouvel utilisateur : 16 semaines à construire avec urmate. */
export function emptyPlan(now = new Date()): Retro {
  const rest = { t: "À définir", k: 0, y: "off", s: "" };
  return {
    start: mondayOf(now),
    weeks: Array.from({ length: 16 }, (_, i) => ({
      ph: i === 0 ? "Démarrage" : "À construire",
      fo: i === 0 ? "Construis ton plan avec urmate." : "",
      in: 1,
      ke: "",
      vo: 0,
      ev: "",
      d: Array.from({ length: 7 }, () => ({ ...rest })),
    })),
  };
}

export async function readPlan(sb: SupabaseClient, userId: string): Promise<Retro | null> {
  const { data } = await sb.from("um_docs").select("data").eq("user_id", userId).eq("coll", PLAN_COLL).eq("id", PLAN_ID).maybeSingle();
  const parsed = data ? RetroZ.safeParse(data.data) : null;
  return parsed && parsed.success ? parsed.data : null;
}

export async function writePlan(sb: SupabaseClient, userId: string, plan: Retro) {
  const { error } = await sb.from("um_docs").upsert({ user_id: userId, coll: PLAN_COLL, id: PLAN_ID, data: plan, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
}
