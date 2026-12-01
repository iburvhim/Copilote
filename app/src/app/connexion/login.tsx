"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/browser";
import { safePath } from "@/lib/safe-path";

type Mode = "login" | "signup";

export default function Login() {
  const params = useSearchParams();
  const suite = safePath(params.get("suite"));
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(params.get("erreur"));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const mail = email.trim().toLowerCase();
    if (mode === "signup") {
      const r = await fetch("/api/signup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: mail, password }) });
      if (!r.ok) {
        const j = await r.json().catch(() => ({}));
        setBusy(false);
        if (j.code === "exists") setMode("login");
        return setMsg(j.message || "Création impossible.");
      }
    }
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: mail, password });
    setBusy(false);
    if (error) return setMsg("E-mail ou mot de passe incorrect.");
    location.href = suite;
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>{mode === "login" ? "Connexion" : "Créer ton compte"}</h2>
      <p className="muted small">{mode === "login" ? "Content de te revoir." : "Ton e-mail et un mot de passe de 8 caractères minimum."}</p>
      <input type="email" required autoComplete="email" placeholder="toi@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Adresse e-mail" />
      <input
        type="password"
        required
        minLength={8}
        autoComplete={mode === "login" ? "current-password" : "new-password"}
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        aria-label="Mot de passe"
      />
      <button className="btn" disabled={busy || !email.includes("@") || password.length < 8}>
        {busy ? "Un instant…" : mode === "login" ? "Entrer" : "Créer mon compte"}
      </button>
      <button type="button" className="btn ghost" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMsg(null); }}>
        {mode === "login" ? "Pas encore de compte ? Créer un compte" : "J'ai déjà un compte"}
      </button>
      {msg && <p className="err-msg">{msg}</p>}
    </form>
  );
}
