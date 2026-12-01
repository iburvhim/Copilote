import Anthropic from "@anthropic-ai/sdk";
import { getVercelOidcToken } from "@vercel/oidc";
import { currentUser, fail, logEvent, supabaseAdmin } from "@/lib/supabase";

// Remplace « sample » (demander à Claude) de la bêta céro⁺ : même entrée, même sortie,
// mais l'appel part du serveur avec la clé API d'urmate., jamais exposée au navigateur.

export const maxDuration = 300;

type Tier = "quick" | "default" | "complex";
type Img = { media_type: "image/jpeg" | "image/png" | "image/gif" | "image/webp"; data: string };
type Body = {
  input: string | { role: "user" | "assistant"; content: string }[];
  images?: Img[];
  modelTier?: Tier | "inherit";
  model?: string;
  effort?: "low" | "medium" | "high";
  json?: boolean;
};

const MODELS: Record<Tier, string> = {
  quick: process.env.URMATE_MODEL_QUICK || "claude-haiku-5-5",
  default: process.env.URMATE_MODEL || "claude-opus-5-5",
  complex: process.env.URMATE_MODEL_COMPLEX || process.env.URMATE_MODEL || "claude-opus-5-5",
};
const EFFORT: Record<Tier, "low" | "medium" | "high"> = { quick: "low", default: "medium", complex: "high" };
// Les modèles qui acceptent le repli automatique côté serveur en cas de refus.
const HAS_FALLBACK = /^claude-(opus-5|opus-5-5|sonnet-5-5|fable-5)/;

const SYSTEM =
  "Tu réponds dans l'app urmate., partenaire d'entraînement. Français, tutoiement, phrases courtes, jamais de tiret cadratin, jamais le mot « coach ». " +
  "Tu ne poses pas de diagnostic et tu ne donnes pas de conseil médical. Tu n'inventes jamais un chiffre : si une donnée manque, dis-le.";
const SYSTEM_JSON = " Réponds uniquement avec du JSON valide, sans texte ni balises autour.";

// Deux voies : la clé API Anthropic si elle est fournie, sinon la passerelle IA de Vercel
// (AI Gateway), authentifiée par le jeton OIDC du déploiement : aucune clé à gérer.
const DIRECT = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
let direct: Anthropic | null = null;
async function anthropic(): Promise<Anthropic> {
  if (DIRECT) return (direct ??= new Anthropic());
  const apiKey = process.env.AI_GATEWAY_API_KEY || (await getVercelOidcToken());
  return new Anthropic({ apiKey, baseURL: "https://ai-gateway.vercel.sh" });
}
/** claude-opus-5-5 -> anthropic/claude-opus-5.5 (identifiants de la passerelle). */
function gatewayModel(m: string): string {
  return "anthropic/" + m.replace(/-(\d+)-(\d+)$/, "-$1.$2");
}

export async function POST(req: Request) {
  const me = await currentUser();
  if (!me) return fail("session_expired", "Connecte-toi.", 401);
  if (!DIRECT && !process.env.VERCEL && !process.env.AI_GATEWAY_API_KEY) {
    return fail("sampling_disabled", "L'IA n'est pas encore configurée sur ce serveur.", 503);
  }
  const body: Body | null = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return fail("invalid_request", "Corps JSON invalide.");
  }
  const tier: Tier = body.modelTier === "quick" || body.modelTier === "complex" ? body.modelTier : "default";
  const model = body.model && /^claude-[a-z0-9-]+$/.test(body.model) ? body.model : MODELS[tier];
  const effort = body.effort ?? EFFORT[tier];

  const raw = typeof body.input === "string" ? [{ role: "user" as const, content: body.input }] : body.input;
  if (!Array.isArray(raw) || raw.at(-1)?.role !== "user" ||
      raw.some((m) => !m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string")) {
    return fail("invalid_request", "La conversation doit se terminer par un message de l'utilisateur.");
  }
  if (body.images != null && (!Array.isArray(body.images) || body.images.some((im) => !im || typeof im.data !== "string"))) {
    return fail("invalid_request", "Les pièces jointes sont invalides.");
  }
  const images = (body.images ?? []).slice(0, 20);
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = raw.map((m, i) => {
    if (i === raw.length - 1 && images.length) {
      return {
        role: "user",
        content: [
          ...images.map((im) => ({ type: "image" as const, source: { type: "base64" as const, media_type: im.media_type, data: im.data } })),
          { type: "text" as const, text: m.content },
        ],
      };
    }
    return { role: m.role, content: String(m.content ?? "") };
  });

  const { data: retryAfter, error: quotaError } = await supabaseAdmin()
    .rpc("um_consume_ai_quota", { account_id: me.user.id });
  if (quotaError || typeof retryAfter !== "number" || !Number.isInteger(retryAfter) || retryAfter < 0) {
    console.warn("Quota IA indisponible", quotaError?.code);
    return fail("unavailable", "Le quota IA est momentanément indisponible.", 503);
  }
  if (retryAfter > 0) {
    const response = fail("quota_exhausted", "Ton quota IA quotidien est atteint. Réessaie après minuit UTC.", 429);
    response.headers.set("Retry-After", String(retryAfter));
    return response;
  }

  const started = Date.now();
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      // Protocole ligne par ligne : {"d":"…"} pour chaque morceau, puis {"done":true,…} ou {"error":…}.
      const send = (o: unknown) => controller.enqueue(encoder.encode(JSON.stringify(o) + "\n"));
      try {
        const client = await anthropic();
        const s = DIRECT
          ? client.beta.messages.stream(
              {
                model,
                max_tokens: 32000,
                system: SYSTEM + (body.json ? SYSTEM_JSON : ""),
                messages,
                output_config: { effort },
                ...(HAS_FALLBACK.test(model) ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
              },
              { signal: req.signal },
            )
          : client.beta.messages.stream(
              { model: gatewayModel(model), max_tokens: 32000, system: SYSTEM + (body.json ? SYSTEM_JSON : ""), messages },
              { signal: req.signal },
            );
        s.on("text", (delta) => send({ d: delta }));
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          send({ error: { code: "refused", message: "urmate. ne peut pas répondre à cette demande." } });
        } else {
          send({ done: true, truncated: final.stop_reason === "max_tokens", model: final.model, tier });
        }
        void logEvent(me.user.id, "ia", Date.now() - started, final.stop_reason !== "refusal", { tier, model: final.model, json: !!body.json, images: images.length });
      } catch (e) {
        const status = e instanceof Anthropic.APIError ? e.status : undefined;
        const code = status === 429 ? "rate_limited" : status === 413 ? "prompt_too_large" : req.signal.aborted ? "cancelled" : "upstream_error";
        send({ error: { code, message: e instanceof Error ? e.message : "Erreur IA." } });
        void logEvent(me.user.id, "ia", Date.now() - started, false, { tier, code, status });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
  });
}
