export const metadata = { title: "Configuration · urmate." };

export default function Page() {
  return (
    <main className="wrap">
      <span className="logo">
        urmate<i>.</i>
      </span>
      <div className="card">
        <h2>Encore une étape</h2>
        <p className="muted small">
          L&apos;app est en ligne, mais la base de données n&apos;est pas encore reliée. Dans Vercel : Storage, base Supabase,
          Connect Project, choisir urmate-app, puis redéployer.
        </p>
      </div>
    </main>
  );
}
