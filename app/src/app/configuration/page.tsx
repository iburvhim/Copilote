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
          L&apos;app est en ligne, mais la base de données n&apos;est pas encore reliée. Ajoute les variables Supabase dans Vercel
          (voir <code>app/README.md</code>), puis redéploie.
        </p>
      </div>
    </main>
  );
}
