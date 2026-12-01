// Connecteurs (montres, bagues, capteurs) : chaque utilisateur branche SES comptes.
// Chaque marque expose un serveur MCP distant protégé par OAuth : urmate. s'y connecte
// au nom de l'utilisateur, garde ses jetons côté serveur, et relaie les appels de l'app.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { auth, UnauthorizedError, type OAuthClientProvider } from "@modelcontextprotocol/sdk/client/auth.js";
import type {
  OAuthClientInformationMixed,
  OAuthClientMetadata,
  OAuthTokens,
} from "@modelcontextprotocol/sdk/shared/auth.js";
import { randomBytes } from "node:crypto";
import { supabaseAdmin } from "./supabase";

export type ConnectorDef = {
  /** Nom utilisé par la bêta céro⁺ dans callTool (ex. « COROS », « Technogym »). */
  key: string;
  label: string;
  what: string;
  /** Adresse du serveur MCP officiel ; surchargeable par variable d'environnement. */
  url?: string;
  env: string;
  /** Domaines de la marque : seules ces adresses sont acceptées (plus celle de la variable d'environnement). */
  hosts: string[];
};

export const CONNECTORS: ConnectorDef[] = [
  { key: "COROS", label: "COROS", what: "montre : sommeil, VFC, charge, séances, plan", url: "https://mcp.coros.com/mcp", env: "URMATE_MCP_COROS", hosts: ["coros.com"] },
  { key: "ULTRAHUMAN", label: "Ultrahuman", what: "bague : sommeil, VFC, récupération, température", env: "URMATE_MCP_ULTRAHUMAN", hosts: ["ultrahuman.com"] },
  { key: "STRAVA", label: "Strava", what: "séances, records, zones", url: "https://mcp.strava.com/mcp", env: "URMATE_MCP_STRAVA", hosts: ["strava.com"] },
  { key: "STRYD", label: "Stryd", what: "puissance, tours, foulée", env: "URMATE_MCP_STRYD", hosts: ["stryd.com"] },
  { key: "Technogym", label: "Technogym", what: "séances en salle (mywellness)", env: "URMATE_MCP_TECHNOGYM", hosts: ["technogym.com", "mywellness.com"] },
];

export function findConnector(name: string): ConnectorDef | undefined {
  const n = name.trim().toUpperCase();
  return CONNECTORS.find((c) => c.key.toUpperCase() === n);
}

export function defaultUrl(c: ConnectorDef): string | undefined {
  return process.env[c.env] || c.url;
}

/** Adresse de connecteur acceptée : https, port standard, sans identifiants, sur un domaine de la marque. */
export function allowedUrl(c: ConnectorDef, raw: string): boolean {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" || u.port || u.username || u.password) return false;
  const def = defaultUrl(c);
  if (def && raw === def) return true;
  const host = u.hostname.toLowerCase();
  return c.hosts.some((d) => host === d || host.endsWith("." + d));
}

type Row = {
  user_id: string;
  server: string;
  url: string;
  client_info: OAuthClientInformationMixed | null;
  tokens: OAuthTokens | null;
  code_verifier: string | null;
  oauth_state: string | null;
  discovery: unknown;
  connected_at: string | null;
};

export async function getRow(userId: string, server: string): Promise<Row | null> {
  const { data } = await supabaseAdmin().from("um_connections").select("*").eq("user_id", userId).eq("server", server).maybeSingle();
  return (data as Row) ?? null;
}

async function patchRow(userId: string, server: string, patch: Partial<Row>) {
  const { error } = await supabaseAdmin()
    .from("um_connections")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("user_id", userId)
    .eq("server", server);
  if (error) throw new Error(error.message);
}

export async function listRows(userId: string): Promise<Row[]> {
  const { data } = await supabaseAdmin().from("um_connections").select("*").eq("user_id", userId);
  return (data as Row[]) ?? [];
}

export async function removeRow(userId: string, server: string) {
  await supabaseAdmin().from("um_connections").delete().eq("user_id", userId).eq("server", server);
}

/** Fournisseur OAuth adossé à la table connections (une ligne par utilisateur et par marque). */
class DbProvider implements OAuthClientProvider {
  authUrl: URL | null = null;
  constructor(
    private userId: string,
    private server: string,
    private origin: string,
    private row: Row,
  ) {}

  get redirectUrl() {
    return `${this.origin}/api/connectors/callback`;
  }
  get clientMetadata(): OAuthClientMetadata {
    return {
      client_name: "urmate.",
      redirect_uris: [this.redirectUrl],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    };
  }
  async state() {
    const s = `${this.server}.${randomBytes(18).toString("base64url")}`;
    this.row.oauth_state = s;
    await patchRow(this.userId, this.server, { oauth_state: s });
    return s;
  }
  clientInformation() {
    return this.row.client_info ?? undefined;
  }
  async saveClientInformation(info: OAuthClientInformationMixed) {
    this.row.client_info = info;
    await patchRow(this.userId, this.server, { client_info: info });
  }
  tokens() {
    return this.row.tokens ?? undefined;
  }
  async saveTokens(tokens: OAuthTokens) {
    this.row.tokens = tokens;
    await patchRow(this.userId, this.server, { tokens, connected_at: new Date().toISOString() });
  }
  redirectToAuthorization(url: URL) {
    this.authUrl = url;
  }
  async saveCodeVerifier(v: string) {
    this.row.code_verifier = v;
    await patchRow(this.userId, this.server, { code_verifier: v });
  }
  codeVerifier() {
    if (!this.row.code_verifier) throw new Error("code_verifier absent");
    return this.row.code_verifier;
  }
  async invalidateCredentials(scope: "all" | "client" | "tokens" | "verifier" | "discovery") {
    const p: Partial<Row> = {};
    if (scope === "all" || scope === "tokens") p.tokens = null;
    if (scope === "all" || scope === "client") p.client_info = null;
    if (scope === "all" || scope === "verifier") p.code_verifier = null;
    if (scope === "all" || scope === "discovery") p.discovery = null;
    Object.assign(this.row, p);
    await patchRow(this.userId, this.server, p);
  }
}

/** Démarre la connexion : renvoie l'adresse de la page d'autorisation de la marque. */
export async function startConnect(userId: string, server: string, url: string, origin: string): Promise<{ redirect?: string; connected?: boolean }> {
  const def = findConnector(server);
  if (!def || !allowedUrl(def, url)) throw new Error("adresse non reconnue pour cette marque");
  const db = supabaseAdmin();
  const existing = await getRow(userId, server);
  if (!existing || existing.url !== url) {
    await db.from("um_connections").upsert({
      user_id: userId,
      server,
      url,
      client_info: null,
      tokens: null,
      code_verifier: null,
      oauth_state: null,
      discovery: null,
      connected_at: null,
      updated_at: new Date().toISOString(),
    });
  } else {
    // nouvelle tentative : on repart de jetons vides, on garde l'inscription du client
    await patchRow(userId, server, { tokens: null, code_verifier: null });
  }
  const row = (await getRow(userId, server))!;
  const p = new DbProvider(userId, server, origin, row);
  const r = await auth(p, { serverUrl: url });
  if (r === "AUTHORIZED") return { connected: true };
  if (!p.authUrl) throw new Error("Pas d'adresse d'autorisation renvoyée par le serveur.");
  return { redirect: p.authUrl.toString() };
}

/** Retour de la page d'autorisation : échange le code contre des jetons. */
export async function finishConnect(userId: string, state: string, code: string, origin: string): Promise<string> {
  const { data } = await supabaseAdmin().from("um_connections").select("*").eq("user_id", userId).eq("oauth_state", state).maybeSingle();
  const row = data as Row | null;
  if (!row) throw new Error("Demande de connexion introuvable ou expirée.");
  const p = new DbProvider(userId, row.server, origin, row);
  const r = await auth(p, { serverUrl: row.url, authorizationCode: code });
  if (r !== "AUTHORIZED") throw new Error("Autorisation refusée.");
  await patchRow(userId, row.server, { oauth_state: null });
  return row.server;
}

export class ConnectorError extends Error {
  constructor(
    public code: "server_not_connected" | "needs_reauth" | "tool_error" | "upstream_error" | "server_not_found",
    message: string,
    public result?: unknown,
  ) {
    super(message);
  }
}

async function withClient<T>(userId: string, serverName: string, origin: string, fn: (c: Client) => Promise<T>): Promise<T> {
  const def = findConnector(serverName);
  const key = def?.key ?? serverName;
  const row = await getRow(userId, key);
  if (!row || !row.tokens || !def || !allowedUrl(def, row.url)) {
    throw new ConnectorError("server_not_connected", `${def?.label ?? serverName} n'est pas encore connecté.`);
  }
  const provider = new DbProvider(userId, key, origin, row);
  const transport = new StreamableHTTPClientTransport(new URL(row.url), { authProvider: provider });
  const client = new Client({ name: "urmate.", version: "0.1.0" });
  try {
    await client.connect(transport);
    return await fn(client);
  } catch (e) {
    if (e instanceof ConnectorError) throw e;
    if (e instanceof UnauthorizedError || provider.authUrl) {
      throw new ConnectorError("needs_reauth", `${def?.label ?? serverName} demande une nouvelle autorisation.`);
    }
    throw new ConnectorError("upstream_error", e instanceof Error ? e.message : String(e));
  } finally {
    await client.close().catch(() => {});
  }
}

/** Contenu utile d'un résultat d'outil : structuredContent, sinon JSON du texte, sinon texte. */
export function payloadOf(r: unknown): unknown {
  const res = r as { content?: unknown; structuredContent?: unknown };
  if (res.structuredContent !== undefined) return res.structuredContent;
  const blocks = Array.isArray(res.content) ? (res.content as { type: string; text?: string }[]) : [];
  const texts = blocks.filter((b) => b.type === "text" && typeof b.text === "string").map((b) => b.text as string);
  if (texts.length === 1) {
    try {
      return JSON.parse(texts[0]);
    } catch {
      return texts[0];
    }
  }
  return texts.length ? texts.join("\n") : undefined;
}

export async function callConnectorTool(userId: string, server: string, tool: string, input: unknown, origin: string) {
  return withClient(userId, server, origin, async (c) => {
    const res = await c.callTool({ name: tool, arguments: (input ?? {}) as Record<string, unknown> });
    const out = { content: (res as { content?: unknown }).content, structuredContent: (res as { structuredContent?: unknown }).structuredContent, payload: payloadOf(res) };
    if (res.isError) {
      const msg = payloadOf(res);
      throw new ConnectorError("tool_error", typeof msg === "string" ? msg : "L'outil a renvoyé une erreur.", out);
    }
    return out;
  });
}

export async function listConnectorTools(userId: string, server: string, origin: string) {
  return withClient(userId, server, origin, async (c) => (await c.listTools()).tools);
}
