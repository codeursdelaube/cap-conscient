"use client";

import { useRouter } from "next/navigation";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const router = useRouter();
  return (
    <html lang="fr">
      <body style={{ margin: 0, background: "#FAF6EC", color: "#06241A", fontFamily: "Arial, sans-serif" }}>
        <main style={{ display: "grid", minHeight: "100svh", placeItems: "center", padding: "2rem" }}>
          <section style={{ width: "min(100%, 40rem)", border: "1px solid rgba(6,36,26,.12)", borderRadius: "2rem", background: "white", padding: "clamp(1.5rem, 5vw, 3.5rem)", boxShadow: "0 24px 80px rgba(6,36,26,.08)" }}>
            <p style={{ margin: 0, color: "#7A5C0F", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase" }}>CAP CONSCIENT</p>
            <p style={{ margin: "2rem 0 .75rem", color: "#7A5C0F", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase" }}>Un instant, nous revenons</p>
            <h1 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 7vw, 3.5rem)", lineHeight: 1.1 }}>Le site rencontre un souci technique.</h1>
            <p style={{ margin: "1.25rem 0 0", color: "#7A5A3E", lineHeight: 1.7 }}>Réessayez dans un instant. Si le problème persiste, revenez plus tard.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", marginTop: "2rem" }}>
              <button type="button" onClick={retry} style={{ minHeight: "3rem", border: 0, borderRadius: "999px", background: "#06241A", color: "#F5EEDC", padding: ".75rem 1.5rem", fontSize: ".95rem", fontWeight: 700, cursor: "pointer" }}>Réessayer</button>
              <button type="button" onClick={() => router.push("/")} style={{ display: "inline-flex", minHeight: "3rem", alignItems: "center", border: "1px solid rgba(6,36,26,.2)", borderRadius: "999px", background: "white", color: "#06241A", padding: ".75rem 1.5rem", fontSize: ".95rem", fontWeight: 700, cursor: "pointer" }}>Retour à l’accueil</button>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
