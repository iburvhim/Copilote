"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/browser";

export default function Login() {
  const params = useSearchParams();
  const suite = params.get("suite") || "/";
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(params.get("erreur"));

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const redirect = `${location.origin}/auth/callback?suite=${encodeURIComponent(suite)}`;
    const { error } = await supabaseBrowser().auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: redirect } });
    setBusy(false);
    if (error) return setMsg("Envoi impossible. Vérifie l'adresse et réessaie dans une minute.");
    setStep("code");
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const { error } = await supabaseBrowser().auth.verifyOtp({ email: email.trim(), token: code.trim(), type: "email" });
    setBusy(false);
    if (error) return setMsg("Code incorrect ou expiré.");
    location.href = suite;
  }

  if (step === "code") {
    return (
      <form className="card" onSubmit={verify}>
        <h2>Regarde tes e-mails</h2>
        <p className="muted small">
          On vient d&apos;envoyer un lien à <b>{email}</b>. Touche-le, ou tape ici le code reçu.
        </p>
        <input inputMode="numeric" autoComplete="one-time-code" placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Code reçu par e-mail" />
        <button className="btn" disabled={busy || code.trim().length < 6}>
          {busy ? "Vérification…" : "Entrer"}
        </button>
        <button type="button" className="btn ghost" onClick={() => setStep("email")}>
          Changer d&apos;adresse
        </button>
        {msg && <p className="err-msg">{msg}</p>}
      </form>
    );
  }

  return (
    <form className="card" onSubmit={send}>
      <h2>Connexion</h2>
      <p className="muted small">Ton adresse e-mail suffit. Pas de mot de passe.</p>
      <input type="email" required autoComplete="email" placeholder="toi@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Adresse e-mail" />
      <button className="btn" disabled={busy || !email.includes("@")}>
        {busy ? "Envoi…" : "Recevoir mon lien"}
      </button>
      {msg && <p className="err-msg">{msg}</p>}
    </form>
  );
}
