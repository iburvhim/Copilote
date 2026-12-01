import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { buildServer, userForToken } from "@/lib/claude-mcp";
import { logEvent } from "@/lib/supabase";

// Point d'entrée MCP « urmate. dans Claude » : https://<domaine>/api/claude/<jeton>/mcp
// Sans état : chaque requête crée un serveur lié à l'utilisateur du jeton.
export const maxDuration = 60;

async function handle(req: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const user = await userForToken(token);
  if (!user) {
    return new Response(JSON.stringify({ jsonrpc: "2.0", error: { code: -32001, message: "Lien urmate. invalide ou révoqué." }, id: null }), {
      status: 401,
      headers: { "content-type": "application/json" },
    });
  }
  const t = Date.now();
  const server = buildServer(user);
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  try {
    return await transport.handleRequest(req);
  } finally {
    void logEvent(user.id, "claude.mcp", Date.now() - t, true, { method: req.method });
  }
}

export { handle as GET, handle as POST, handle as DELETE };
