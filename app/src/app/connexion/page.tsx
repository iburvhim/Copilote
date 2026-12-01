import { Suspense } from "react";
import Login from "./login";

export const metadata = { title: "Connexion · urmate." };

export default function Page() {
  return (
    <main className="wrap">
      <div className="head">
        <span className="logo">
          urmate<i>.</i>
        </span>
      </div>
      <Suspense>
        <Login />
      </Suspense>
      <p className="muted small">Your training. Your rules.</p>
    </main>
  );
}
