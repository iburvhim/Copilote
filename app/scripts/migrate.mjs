// Crée ou met à jour les tables urmate. dans Supabase à chaque déploiement.
// Utilise la connexion Postgres fournie par l'intégration Supabase de Vercel.
// Sans base reliée, ne fait rien : le déploiement continue.
import { readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!url) {
  console.log("migrate : pas de base reliée, étape ignorée.");
  process.exit(0);
}
const sql = await readFile(new URL("../supabase/schema.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: url.replace(/[?&]sslmode=[^&]*/, ""), ssl: { rejectUnauthorized: false } });
try {
  await client.connect();
  await client.query(sql);
  await client.query("notify pgrst, 'reload schema'");
  console.log("migrate : schéma urmate. à jour.");
} catch (e) {
  console.error("migrate : échec (" + (e && e.message) + ")");
  process.exitCode = process.env.VERCEL ? 1 : 0;
} finally {
  await client.end().catch(() => {});
}
