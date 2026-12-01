// urmate. dans Claude : un serveur MCP par utilisateur, à ajouter comme connecteur personnalisé
// dans claude.ai (Réglages > Connecteurs). Claude lit et met à jour le plan et le suivi de l'utilisateur.
import { createHash, randomBytes } from "node:crypto";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { supabaseAdmin } from "./supabase";
import { PLAN_COLL, RetroZ, writePlan, DayZ } from "./plan";
import { addDays, locate, planFor, todayParis } from "./userplan";

export function hashToken(t: string) {
  return createHash("sha256").update(t).digest("hex");
}

export async function createLink(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const db = supabaseAdmin();
  // un seul lien actif par utilisateur : en créer un nouveau révoque l'ancien
  await db.from("um_claude_links").delete().eq("user_id", userId);
  const { error } = await db.from("um_claude_links").insert({ token_hash: hashToken(token), user_id: userId });
  if (error) throw new Error(error.message);
  return token;
}

export async function userForToken(token: string): Promise<{ id: string; email: string | null } | null> {
  if (!/^[A-Za-z0-9_-]{32,64}$/.test(token)) return null;
  const db = supabaseAdmin();
  const { data } = await db.from("um_claude_links").select("user_id").eq("token_hash", hashToken(token)).maybeSingle();
  if (!data) return null;
  void db.from("um_claude_links").update({ last_used: new Date().toISOString() }).eq("token_hash", hashToken(token));
  const { data: u } = await db.auth.admin.getUserById(data.user_id);
  return { id: data.user_id, email: u.user?.email ?? null };
}

const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format AAAA-MM-JJ");
const NAME = z.string().regex(/^[A-Za-z0-9_\-]{1,64}$/);
const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

function text(o: unknown) {
  return { content: [{ type: "text" as const, text: typeof o === "string" ? o : JSON.stringify(o, null, 1) }] };
}
function err(msg: string) {
  return { content: [{ type: "text" as const, text: msg }], isError: true };
}

const GUIDE = `urmate. est le partenaire d'entraînement de l'utilisateur (course, salle, Hyrox, triathlon).
Règles : l'utilisateur décide, tu proposes. Annonce chaque modification avant de l'écrire et attends son accord,
sauf consigne explicite. Une seule ligne rouge : douleur et sécurité. Jamais de diagnostic ni de conseil médical.
N'invente jamais un chiffre. Français, tutoiement, phrases courtes, jamais le mot « coach ».
Plan : semaines (ph phase, fo focus, in intensité 1 à 5, ke séance clé, vo volume km, ev événement) de 7 jours
(t texte de séance, y type parmi vma, seuil, ef, force, course, natation, velo, off ; k 1 si séance clé ; s statut ✓ ~ ✗ ou vide).
Les données de suivi sont rangées par collection (suivi, jours, journal, poids, soins, mental, food, notes…), souvent avec la date en identifiant.`;

export function buildServer(user: { id: string; email: string | null }) {
  const db = supabaseAdmin();
  const server = new McpServer({ name: "urmate.", version: "0.1.0" }, { instructions: GUIDE });

  server.registerTool(
    "aujourdhui",
    {
      title: "Ma journée urmate.",
      description: "La séance prévue un jour donné (aujourd'hui par défaut) et tout ce qui est noté ce jour-là (ressenti, suivi, journal, poids…).",
      inputSchema: { date: DATE.optional().describe("AAAA-MM-JJ, aujourd'hui (heure de Paris) par défaut") },
      annotations: { readOnlyHint: true },
    },
    async ({ date }) => {
      const day = date ?? todayParis();
      const { plan } = await planFor(db, user);
      const at = locate(plan, day);
      const week = at ? plan.weeks[at.w] : null;
      const { data } = await db.from("um_docs").select("coll,id,data").eq("user_id", user.id).neq("coll", PLAN_COLL).like("id", `${day}%`);
      const notes: Record<string, Record<string, unknown>> = {};
      for (const r of data ?? []) (notes[r.coll] ??= {})[r.id] = r.data;
      return text({
        date: day,
        jour: at ? JOURS[at.d] : null,
        semaine: at ? { numero: at.w + 1, phase: week!.ph, focus: week!.fo, intensite: week!.in, seance_cle: week!.ke, volume_km: week!.vo, evenement: week!.ev } : null,
        seance: at ? week!.d[at.d] : null,
        donnees_du_jour: notes,
        hors_plan: !at,
      });
    },
  );

  server.registerTool(
    "plan",
    {
      title: "Mon plan",
      description: "Le plan d'entraînement : une ou plusieurs semaines à partir d'une date.",
      inputSchema: {
        depuis: DATE.optional().describe("première date voulue, aujourd'hui par défaut"),
        semaines: z.number().int().min(1).max(60).optional().describe("nombre de semaines, 2 par défaut"),
        tout: z.boolean().optional().describe("true pour le plan complet (début, toutes les semaines)"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ depuis, semaines, tout }) => {
      const { plan, source } = await planFor(db, user);
      if (tout) return text({ source, ...plan });
      const from = locate(plan, depuis ?? todayParis()) ?? { w: 0, d: 0 };
      const n = semaines ?? 2;
      return text({
        source,
        debut_du_plan: plan.start,
        semaines: plan.weeks.slice(from.w, from.w + n).map((w, i) => {
          const monday = addDays(plan.start, (from.w + i) * 7);
          return { numero: from.w + i + 1, lundi: monday, ...w, d: w.d.map((x, j) => ({ date: addDays(monday, j), jour: JOURS[j], ...x })) };
        }),
      });
    },
  );

  server.registerTool(
    "modifier_seance",
    {
      title: "Modifier une séance",
      description: "Change la séance d'un jour du plan. À n'utiliser qu'après accord explicite de l'utilisateur.",
      inputSchema: {
        date: DATE,
        texte: z.string().min(1).max(500).describe("texte court de la séance"),
        type: z.enum(["vma", "seuil", "ef", "force", "course", "natation", "velo", "off"]),
        cle: z.boolean().optional().describe("séance clé de la semaine"),
      },
    },
    async ({ date, texte, type, cle }) => {
      const { plan } = await planFor(db, user);
      const at = locate(plan, date);
      if (!at) return err("Cette date est hors du plan. Utilise definir_plan pour l'étendre.");
      const before = plan.weeks[at.w].d[at.d];
      plan.weeks[at.w].d[at.d] = DayZ.parse({ ...before, t: texte, y: type, k: cle === undefined ? before.k : cle ? 1 : 0 });
      await writePlan(db, user.id, plan);
      await db.from("um_docs").upsert({
        user_id: user.id,
        coll: "journal",
        id: `${date}-claude-${Date.now()}`,
        data: { date, source: "discussion", quoi: "séance modifiée depuis Claude", avant: before.t, apres: texte, at: new Date().toISOString() },
      });
      return text({ ok: true, date, avant: before, apres: plan.weeks[at.w].d[at.d] });
    },
  );

  server.registerTool(
    "definir_plan",
    {
      title: "Enregistrer un plan complet",
      description:
        "Remplace le plan complet de l'utilisateur (construction ou import d'un plan). Format : {start: lundi AAAA-MM-JJ, weeks: [{ph, fo, in, ke, vo, ev, d: [7 jours {t, y, k, s}]}]}. Toujours montrer le plan et obtenir l'accord avant.",
      inputSchema: { plan: RetroZ },
    },
    async ({ plan }) => {
      if (new Date(plan.start + "T00:00:00Z").getUTCDay() !== 1) return err("La date de début doit être un lundi.");
      await writePlan(db, user.id, plan);
      return text({ ok: true, semaines: plan.weeks.length, debut: plan.start, fin: addDays(plan.start, plan.weeks.length * 7 - 1) });
    },
  );

  server.registerTool(
    "collections",
    {
      title: "Ce qui est enregistré",
      description: "Liste les collections de données de l'utilisateur avec leur nombre d'éléments et la dernière mise à jour.",
      inputSchema: {},
      annotations: { readOnlyHint: true },
    },
    async () => {
      const { data } = await db.from("um_docs").select("coll,updated_at").eq("user_id", user.id).neq("coll", PLAN_COLL).limit(20000);
      const out: Record<string, { n: number; derniere_maj: string }> = {};
      for (const r of data ?? []) {
        const c = (out[r.coll] ??= { n: 0, derniere_maj: r.updated_at });
        c.n++;
        if (r.updated_at > c.derniere_maj) c.derniere_maj = r.updated_at;
      }
      return text(out);
    },
  );

  server.registerTool(
    "lire",
    {
      title: "Lire des données",
      description: "Lit une collection (ou un élément) : suivi, jours, journal, poids, soins, mental, food, notes, briefs…",
      inputSchema: {
        collection: NAME,
        id: z.string().max(200).optional(),
        depuis: z.string().max(20).optional().describe("ne garder que les identifiants >= cette valeur (souvent une date)"),
        limite: z.number().int().min(1).max(200).optional(),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ collection, id, depuis, limite }) => {
      let q = db.from("um_docs").select("id,data,updated_at").eq("user_id", user.id).eq("coll", collection);
      if (collection === PLAN_COLL) return err("Utilise l'outil plan.");
      if (id) q = q.eq("id", id);
      if (depuis) q = q.gte("id", depuis);
      const { data, error } = await q.order("id", { ascending: false }).limit(limite ?? 30);
      if (error) return err(error.message);
      return text(data ?? []);
    },
  );

  server.registerTool(
    "ecrire",
    {
      title: "Enregistrer une donnée",
      description:
        "Crée ou met à jour un élément d'une collection (par exemple une note, un ressenti, un poids). mode fusion par défaut : seuls les champs donnés changent. À n'utiliser qu'avec l'accord de l'utilisateur.",
      inputSchema: {
        collection: NAME,
        id: z.string().min(1).max(200),
        donnees: z.record(z.string(), z.unknown()),
        mode: z.enum(["fusion", "remplacer"]).optional(),
      },
    },
    async ({ collection, id, donnees, mode }) => {
      if (collection === PLAN_COLL) return err("Utilise definir_plan ou modifier_seance.");
      if (JSON.stringify(donnees).length > 200_000) return err("Données trop volumineuses.");
      let data = donnees;
      if (mode !== "remplacer") {
        const { data: cur } = await db.from("um_docs").select("data").eq("user_id", user.id).eq("coll", collection).eq("id", id).maybeSingle();
        data = { ...((cur?.data as Record<string, unknown>) ?? {}), ...donnees };
      }
      const { error } = await db.from("um_docs").upsert({ user_id: user.id, coll: collection, id, data, updated_at: new Date().toISOString() });
      if (error) return err(error.message);
      return text({ ok: true, collection, id });
    },
  );

  return server;
}
