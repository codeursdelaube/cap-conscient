import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createAnnouncement, createNewsArticle, deleteAnnouncement, deleteNewsArticle, logOut, setAnnouncementPublished, setNewsPublished } from "../actions";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";
import type { Announcement, NewsArticle } from "@/generated/prisma/client";

export const metadata: Metadata = { title: "Gestion du contenu — CAP CONSCIENT" };
export const instant = false;

const fieldClass = "mt-2 w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-forest outline-none focus:border-gold";
const labelClass = "block text-sm font-semibold text-forest";
const buttonClass = "rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream transition hover:bg-forest/85";
const errorMessages: Record<string, string> = {
  configuration: "L’espace de gestion est momentanément indisponible. Réessayez plus tard.",
  identifiants: "Adresse e-mail ou mot de passe incorrect. Vérifiez vos informations et réessayez.",
  session: "Votre session a expiré. Connectez-vous à nouveau.",
  annonce: "Vérifiez le titre, la date, le lieu et la description de l’annonce.",
  actualite: "Vérifiez les champs de l’actualité et sélectionnez une image.",
  "image-format": "Format non pris en charge. Choisissez une image JPG, PNG ou WebP.",
  "image-taille": "Image trop volumineuse. Choisissez un fichier de 5 Mo maximum.",
  "image-service": "L’envoi de l’image est momentanément indisponible. Réessayez dans quelques instants.",
  publication: "L’enregistrement a échoué. Réessayez dans quelques instants.",
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ erreur?: string; ok?: string }> }) {
  await connection();
  const { erreur, ok } = await searchParams;
  if (!(await isAdmin())) redirect("/publish");

  const prisma = getPrisma();
  let announcements: Announcement[] = [];
  let articles: NewsArticle[] = [];
  let announcementsUnavailable = false;
  let articlesUnavailable = false;
  try {
    announcements = await prisma.announcement.findMany({ orderBy: { eventDate: "asc" }, take: 100 });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    console.error("[publish] Failed to load announcements", { code });
    announcementsUnavailable = true;
  }
  try {
    articles = await prisma.newsArticle.findMany({ orderBy: { publishedAt: "desc" }, take: 100 });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    console.error("[publish] Failed to load news", { code });
    articlesUnavailable = true;
  }

  return (
    <main className="min-h-screen bg-[#FAF6EC] px-4 pb-20 pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A25]">CAP CONSCIENT</p>
            <h1 className="mt-2 font-serif text-4xl text-forest">Gestion du contenu</h1>
            <p className="mt-2 text-forest/70">Annonces, agenda et actualités du site.</p>
          <a href="/publish/export" className="mt-5 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-forest/85">
            Exporter les inscriptions (Excel)
          </a>
          </div>
          <form action={logOut}><button type="submit" className="rounded-full border border-forest/20 px-5 py-3 text-sm font-semibold text-forest">Se déconnecter</button></form>
        </header>
        {ok && <p className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-900">Publication mise à jour.</p>}
        {erreur && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">{errorMessages[erreur] ?? "Une erreur est survenue. Vérifiez les informations puis réessayez."}</p>}
        {(announcementsUnavailable || articlesUnavailable) && <p role="status" className="mt-6 rounded-xl border border-gold/20 bg-gold/10 p-4 text-sm text-forest">{announcementsUnavailable && articlesUnavailable ? "Les annonces et actualités sont momentanément indisponibles. Veuillez réessayer dans quelques instants." : announcementsUnavailable ? "Les annonces sont momentanément indisponibles. Les actualités restent accessibles." : "Les actualités sont momentanément indisponibles. Les annonces restent accessibles."}</p>}

        <section className="mt-10 grid gap-8 xl:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B58A25]">Agenda et carrousel du héros</p>
            <h2 className="mt-2 font-serif text-2xl text-forest">Ajouter une annonce</h2>
            <form action={createAnnouncement} className="mt-6 space-y-4">
              <label className={labelClass}>Titre<input className={fieldClass} name="title" maxLength={140} required /></label>
              <label className={labelClass}>Date<input className={fieldClass} name="eventDate" type="date" required /></label>
              <label className={labelClass}>Lieu<input className={fieldClass} name="location" maxLength={160} required /></label>
              <label className={labelClass}>Description<textarea className={fieldClass} name="description" rows={4} maxLength={1500} required /></label>
              <button type="submit" className={buttonClass}>Enregistrer l’annonce</button>
            </form>
            <h3 className="mt-9 border-t border-forest/10 pt-6 font-serif text-xl text-forest">Annonces existantes</h3>
            <ul className="mt-4 divide-y divide-forest/10">
              {announcements.map((item) => (
                <li key={item.id} className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-semibold text-forest">{item.title}</p><p className="mt-1 text-sm text-forest/65">{item.eventDate.toLocaleDateString("fr-FR", { dateStyle: "long", timeZone: "UTC" })} · {item.location}</p><p className="mt-1 text-xs font-bold uppercase tracking-wide">{item.published ? "Publiée" : "Brouillon"}</p></div>
                    <div className="flex gap-2">
                      <form action={setAnnouncementPublished}><input type="hidden" name="id" value={item.id} /><input type="hidden" name="published" value={String(!item.published)} /><button className="rounded-full border border-forest/20 px-3 py-2 text-xs font-semibold text-forest" type="submit">{item.published ? "Dépublier" : "Publier"}</button></form>
                      <form action={deleteAnnouncement}><input type="hidden" name="id" value={item.id} /><button className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-700" type="submit">Supprimer</button></form>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B58A25]">Articles avec image</p>
            <h2 className="mt-2 font-serif text-2xl text-forest">Publier une actualité</h2>
            <form action={createNewsArticle} className="mt-6 space-y-4">
              <label className={labelClass}>Titre<input className={fieldClass} name="title" maxLength={180} required /></label>
              <label className={labelClass}>Catégorie<input className={fieldClass} name="category" maxLength={80} required /></label>
              <label className={labelClass}>Résumé<textarea className={fieldClass} name="excerpt" rows={2} maxLength={500} required /></label>
              <label className={labelClass}>Article<textarea className={fieldClass} name="content" rows={7} maxLength={12000} required /></label>
              <label className={labelClass}>Image (JPG, PNG ou WebP, 5 Mo maximum)<input className={`${fieldClass} file:mr-4 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:text-sm file:font-semibold file:text-cream`} name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
              <button type="submit" className={buttonClass}>Publier l’actualité</button>
            </form>
            <h3 className="mt-9 border-t border-forest/10 pt-6 font-serif text-xl text-forest">Actualités existantes</h3>
            <ul className="mt-4 divide-y divide-forest/10">
              {articles.map((article) => (
                <li key={article.id} className="py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-semibold text-forest">{article.title}</p><p className="mt-1 text-sm text-forest/65">{article.category} · {article.publishedAt.toLocaleDateString("fr-FR", { dateStyle: "long" })}</p><p className="mt-1 text-xs font-bold uppercase tracking-wide">{article.published ? "Publiée" : "Brouillon"}</p></div>
                    <div className="flex gap-2">
                      <form action={setNewsPublished}><input type="hidden" name="id" value={article.id} /><input type="hidden" name="published" value={String(!article.published)} /><button className="rounded-full border border-forest/20 px-3 py-2 text-xs font-semibold text-forest" type="submit">{article.published ? "Dépublier" : "Publier"}</button></form>
                      <form action={deleteNewsArticle}><input type="hidden" name="id" value={article.id} /><button className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-700" type="submit">Supprimer</button></form>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
