// Adresse de retour sûre : un chemin interne à l'app, jamais un autre site ni un « javascript: ».
// Refuse « //site », « /\site » (le navigateur lit \ comme /), et les caractères de contrôle
// (le navigateur retire tabulations et retours à la ligne, ce qui peut reformer « //site »).
const BASE = "https://urmate.invalid";

export function safePath(s: string | null | undefined, fallback = "/"): string {
  if (typeof s !== "string" || !s.startsWith("/") || s.startsWith("//")) return fallback;
  if (/[\\\u0000-\u001f\u007f]/.test(s)) return fallback;
  try {
    const u = new URL(s, BASE);
    if (u.origin !== BASE) return fallback;
    return u.pathname + u.search + u.hash;
  } catch {
    return fallback;
  }
}
