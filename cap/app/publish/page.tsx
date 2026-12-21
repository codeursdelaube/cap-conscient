import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { logIn } from "./actions";
import { isAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Connexion — CAP CONSCIENT" };
export const instant = false;

const fieldClass = "mt-2 w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-forest outline-none focus:border-gold";
const buttonClass = "rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream transition hover:bg-forest/85";

const loginErrors: Record<string, string> = {
  configuration: "La connexion est momentanément indisponible. Réessayez plus tard.",
  identifiants: "Adresse e-mail ou mot de passe incorrect. Vérifiez vos informations et réessayez.",
  session: "Votre session a expiré. Connectez-vous à nouveau.",
};

export default async function PublishLoginPage({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  await connection();
  if (await isAdmin()) redirect("/publish/gestion");
  const { erreur } = await searchParams;

  return (
    <main className="min-h-screen bg-[#FAF6EC] px-4 py-32">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A25]">CAP CONSCIENT</p>
        <h1 className="mt-3 font-serif text-3xl text-forest">Espace de gestion</h1>
        <p className="mt-3 text-sm leading-relaxed text-forest/70">Connectez-vous pour gérer les annonces, l’agenda et les actualités.</p>
        {erreur && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">{loginErrors[erreur] ?? "Une erreur est survenue. Réessayez dans quelques instants."}</p>}
        <form action={logIn} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold text-forest">Adresse e-mail<input className={fieldClass} type="email" name="email" autoComplete="username" required /></label>
          <label className="block text-sm font-semibold text-forest">Mot de passe<input className={fieldClass} type="password" name="password" autoComplete="current-password" required /></label>
          <button className={`${buttonClass} w-full`} type="submit">Se connecter</button>
        </form>
      </div>
    </main>
  );
}
