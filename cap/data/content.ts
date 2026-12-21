import "server-only";
import { getPrisma } from "@/lib/prisma";

export type PublicAnnouncement = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
};

export type PublicNewsArticle = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  date: string;
};

const initialAnnouncements: PublicAnnouncement[] = [
  {
    id: "evt-1",
    title: "Journée de reboisement communautaire",
    date: "2027-01-15",
    location: "Adidogomé, Lomé",
    description: "Grande campagne de plantation d’arbres avec les jeunes du quartier. Objectif : 500 arbres plantés en une journée.",
  },
  {
    id: "evt-2",
    title: "Atelier d’éveil et de leadership",
    date: "2027-02-10",
    location: "Centre communautaire, Lomé",
    description: "Formation de deux jours sur la connaissance de soi et le leadership pour les jeunes de 18 à 30 ans.",
  },
  {
    id: "evt-3",
    title: "Camp de vacances éducatif",
    date: "2027-03-20",
    location: "Kpalimé, Togo",
    description: "Une semaine d’activités éducatives et ludiques pour les enfants des communautés rurales.",
  },
];

const initialNews: PublicNewsArticle[] = [
  {
    id: "news-1",
    slug: "nouvelle-salle-alphabetisation-adidogome",
    category: "Éducation & Alphabétisation",
    date: "2026-11-15",
    title: "Inauguration de notre nouvelle salle d’alphabétisation à Adidogomé",
    excerpt: "Grâce au soutien de nos partenaires, 40 adultes bénéficieront désormais de cours d’alphabétisation dans un cadre digne et adapté.",
    content: "Grâce au soutien de nos partenaires, 40 adultes bénéficieront désormais de cours d’alphabétisation dans un cadre digne et adapté.",
    imageUrl: "/education.jpg",
  },
  {
    id: "news-2",
    slug: "campagne-prevention-sanitaire-enfants",
    category: "Santé primaire",
    date: "2026-11-02",
    title: "Campagne de prévention sanitaire : 500 enfants sensibilisés",
    excerpt: "Notre équipe de santé communautaire a conduit une campagne de prévention dans 5 quartiers de Lomé, touchant plus de 500 enfants.",
    content: "Notre équipe de santé communautaire a conduit une campagne de prévention dans 5 quartiers de Lomé, touchant plus de 500 enfants.",
    imageUrl: "/santeprimaire.jpg",
  },
  {
    id: "news-3",
    slug: "femmes-cooperative-agricole-golfe-7",
    category: "Autonomisation",
    date: "2026-10-18",
    title: "Formation en entrepreneuriat : 20 femmes créent leur coopérative",
    excerpt: "À l’issue de notre programme de 3 mois, 20 femmes de la commune du Golfe 7 ont officiellement créé leur première coopérative agricole.",
    content: "À l’issue de notre programme de 3 mois, 20 femmes de la commune du Golfe 7 ont officiellement créé leur première coopérative agricole.",
    imageUrl: "/autonomisation.png",
  },
];

function databaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export async function getAnnouncements(limit?: number) {
  if (!databaseConfigured()) return limit ? initialAnnouncements.slice(0, limit) : initialAnnouncements;
  try {
    const rows = await getPrisma().announcement.findMany({
      where: { published: true, eventDate: { gte: new Date(new Date().toISOString().slice(0, 10)) } },
      orderBy: { eventDate: "asc" },
      ...(limit ? { take: limit } : {}),
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      date: row.eventDate.toISOString().slice(0, 10),
      location: row.location,
      description: row.description,
    }));
  } catch {
    return limit ? initialAnnouncements.slice(0, limit) : initialAnnouncements;
  }
}

export async function getLatestNews(limit?: number) {
  if (!databaseConfigured()) return limit ? initialNews.slice(0, limit) : initialNews;
  try {
    const rows = await getPrisma().newsArticle.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      ...(limit ? { take: limit } : {}),
    });
    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      category: row.category,
      excerpt: row.excerpt,
      content: row.content,
      imageUrl: row.imageUrl,
      date: row.publishedAt.toISOString().slice(0, 10),
    }));
  } catch {
    return limit ? initialNews.slice(0, limit) : initialNews;
  }
}
