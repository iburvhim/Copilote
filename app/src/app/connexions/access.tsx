"use client";
import { useState } from "react";

type C = { key: string; label: string; what: string; url: string; connected: boolean };

export default function Access(props: {
  email: string;
  connectors: C[];
  claudeLinkActive: boolean;
  claudeLastUsed: string | null;
  flash: { ok: string | null; error: string | null; ask: string | null };
}) {
  const [list, setList] = useState(props.connectors);
  const [edit, setEdit] = useState<string | null>(props.flash.ask);
  const [urls, setUrls] = useState<Record<string, string>>(Object.fromEntries(props.connectors.map((c) => [c.key, c.url])));
  const [link, setLink] = useState<string | null>(null);
  const [linkActive, setLinkActive] = useState(props.claudeLinkActive);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const okLabel = props.flash.ok ? list.find((c) => c.key === props.flash.ok)?.label ?? props.flash.ok : null;

  function connect(c: C) {
    const url = (urls[c.key] || "").trim();
    if (!url) return setEdit(c.key);
    location.href = `/api/connectors/connect?server=${encodeURIComponent(c.key)}&url=${encodeURIComponent(url)}&back=/connexions`;
  }
  async function disconnect(c: C) {
    if (!confirm(`Déconnecter ${c.label} ? urmate. ne lira plus ces données.`)) return;
    await fetch("/api/connectors/disconnect", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ server: c.key }) });
    setList((l) => l.map((x) => (x.key === c.key ? { ...x, connected: false } : x)));
  }
  async function newLink() {
    if (linkActive && !confirm("Créer un nouveau lien ? L'ancien ne marchera plus dans Claude.")) return;
    setBusy(true);
    const r = await fetch("/api/claude-link", { method: "POST" });
    setBusy(false);
    if (!r.ok) return alert("Création impossible, réessaie.");
    const j = await r.json();
    setLink(j.url);
    setLinkActive(true);
    setCopied(false);
  }
  async function revoke() {
    if (!confirm("Couper l'accès de Claude à urmate. ?")) return;
    await fetch("/api/claude-link", { method: "DELETE" });
    setLink(null);
    setLinkActive(false);
  }
  async function copy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      {okLabel && <p className="ok-msg">{okLabel} est connecté.</p>}
      {props.flash.error && <p className="err-msg">{props.flash.error}</p>}

      <section className="card">
        <span className="eyebrow">Montres et capteurs</span>
        <h2>Tes sources</h2>
        <p className="muted small">Chaque source s&apos;ouvre sur la page de la marque : tu te connectes avec ton compte, urmate. ne voit jamais ton mot de passe.</p>
        <div className="list">
          {list.map((c) => (
            <div key={c.key}>
              <div className="row">
                <div>
                  <b>{c.label}</b>
                  <span>{c.what}</span>
                </div>
                {c.connected ? (
                  <button className="btn ghost" onClick={() => disconnect(c)} aria-label={`Déconnecter ${c.label}`}>
                    <span className="pill ok">
                      <i />
                      Connecté
                    </span>
                  </button>
                ) : (
                  <button className="btn" onClick={() => connect(c)}>
                    Connecter
                  </button>
                )}
              </div>
              {(edit === c.key || (!c.connected && !urls[c.key])) && (
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                  <label className="muted small" htmlFor={`u-${c.key}`}>
                    Adresse du connecteur {c.label} (donnée par la marque, commence par https://)
                  </label>
                  <input
                    id={`u-${c.key}`}
                    inputMode="url"
                    placeholder="https://…/mcp"
                    value={urls[c.key] || ""}
                    onChange={(e) => setUrls((u) => ({ ...u, [c.key]: e.target.value }))}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="note">Garmin, Apple Watch, Samsung, Polar, Suunto, Oura, Whoop et les balances passent par une capture d&apos;écran, directement dans l&apos;app.</p>
      </section>

      <section className="card">
        <span className="eyebrow">urmate. dans Claude</span>
        <h2>Parle à urmate. depuis Claude</h2>
        <p className="muted small">
          Ajoute urmate. comme connecteur dans ton Claude : il lit ton plan et ton suivi, et peut modifier une séance quand tu le lui demandes.
        </p>
        {link ? (
          <>
            <code className="link">{link}</code>
            <button className="btn" onClick={copy}>
              {copied ? "Copié" : "Copier le lien"}
            </button>
            <p className="note">Ce lien est personnel, comme une clé. Il ne s&apos;affiche qu&apos;une fois : garde-le pour toi.</p>
          </>
        ) : (
          <button className="btn" onClick={newLink} disabled={busy}>
            {busy ? "Création…" : linkActive ? "Créer un nouveau lien" : "Créer mon lien"}
          </button>
        )}
        <ol className="steps">
          <li>Dans Claude : Réglages, puis Connecteurs, puis « Ajouter un connecteur personnalisé ».</li>
          <li>Nom : urmate. ; adresse : colle ton lien.</li>
          <li>Dans une discussion, demande par exemple « Quelle est ma séance aujourd&apos;hui ? ».</li>
        </ol>
        {linkActive && (
          <button className="btn danger" onClick={revoke}>
            Couper l&apos;accès de Claude
          </button>
        )}
        {props.claudeLastUsed && linkActive && <p className="muted small">Dernière utilisation : {new Date(props.claudeLastUsed).toLocaleString("fr-FR")}</p>}
      </section>

      <section className="card">
        <span className="eyebrow">Compte</span>
        <div className="row">
          <div>
            <b>{props.email}</b>
            <span>Tes données ne sont visibles que par toi.</span>
          </div>
          <form action="/deconnexion" method="post">
            <button className="btn ghost">Se déconnecter</button>
          </form>
        </div>
      </section>
    </>
  );
}
