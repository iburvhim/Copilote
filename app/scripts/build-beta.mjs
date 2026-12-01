// Prépare la bêta céro⁺ pour Vercel, sans toucher à son code :
// 1. injecte le pont window.claude (public/urmate-shim.js) avant tout script de la page ;
// 2. laisse le plan venir du serveur (plan propre à chaque utilisateur) ;
// 3. remplace les rares textes qui renvoient à l'app Claude ;
// 4. extrait le plan embarqué (celui du compte propriétaire) pour le serveur MCP.
import { readFile, writeFile, mkdir } from "node:fs/promises";

const SRC = new URL("../beta/cero.html", import.meta.url);
const OUT = new URL("../beta/dist/", import.meta.url);

let html = await readFile(SRC, "utf8");
const fail = (m) => {
  console.error("build-beta : " + m);
  process.exit(1);
};
function replaceOnce(from, to, label) {
  const n = html.split(from).length - 1;
  if (n !== 1) fail(`« ${label} » trouvé ${n} fois (attendu : 1). La bêta a changé : vérifier le script.`);
  html = html.replace(from, () => to);
}

// 1. pont + données de démarrage, juste après <body>
replaceOnce(
  "</style></head><body>",
  `</style><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="theme-color" content="#08080a"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"></head><body><!--URMATE_BOOT--><script src="/urmate-shim.js"></script>`,
  "en-tête",
);

// 2. plan : celui de l'utilisateur s'il existe, sinon celui embarqué
const m = html.match(/\nconst RETRO = (\{.*\});?\n/);
if (!m) fail("plan RETRO introuvable");
const retro = JSON.parse(m[1]);
replaceOnce("\nconst RETRO = {", "\nconst RETRO = (window.__URMATE__&&window.__URMATE__.retro)||{", "plan RETRO");

// 3. textes liés à l'app Claude
replaceOnce(
  "Pour connecter : dans Claude, <b>Réglages → Connecteurs</b>, ajoute la source, puis touche « À connecter ».",
  "Pour connecter : touche « À connecter », connecte-toi chez la marque, puis reviens ici. Tout se gère aussi dans <a href=\"/connexions\" style=\"color:var(--accent)\">Mes accès</a>.",
  "aide connexions",
);
replaceOnce(
  "Les connecteurs ne sont pas disponibles dans cette vue : ouvre urmate. dans l'app Claude.",
  "Les connecteurs ne répondent pas. Réessaie dans un instant.",
  "message connecteurs",
);

await mkdir(OUT, { recursive: true });
await writeFile(new URL("app.html", OUT), html);
await writeFile(new URL("retro-owner.json", OUT), JSON.stringify(retro));
console.log(`build-beta : app.html (${(html.length / 1e6).toFixed(1)} Mo), plan embarqué de ${retro.weeks.length} semaines.`);
