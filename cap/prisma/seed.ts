import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL est requise pour le seed.");

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const announcements = [
  {
    id: "evt-1",
    title: "Journée de reboisement communautaire",
    eventDate: new Date("2027-01-15T00:00:00.000Z"),
    location: "Adidogomé, Lomé",
    description: "Grande campagne de plantation d’arbres avec les jeunes du quartier. Objectif : 500 arbres plantés en une journée.",
  },
  {
    id: "evt-2",
    title: "Atelier d’éveil et de leadership",
    eventDate: new Date("2027-02-10T00:00:00.000Z"),
    location: "Centre communautaire, Lomé",
    description: "Formation de deux jours sur la connaissance de soi et le leadership pour les jeunes de 18 à 30 ans.",
  },
  {
    id: "evt-3",
    title: "Camp de vacances éducatif",
    eventDate: new Date("2027-03-20T00:00:00.000Z"),
    location: "Kpalimé, Togo",
    description: "Une semaine d’activités éducatives et ludiques pour les enfants des communautés rurales.",
  },
];

const articles = [
  {
    slug: "nouvelle-salle-alphabetisation-adidogome",
    title: "Inauguration de notre nouvelle salle d’alphabétisation à Adidogomé",
    category: "Éducation & Alphabétisation",
    excerpt: "Grâce au soutien de nos partenaires, 40 adultes bénéficieront désormais de cours d’alphabétisation dans un cadre digne et adapté.",
    content: "Grâce au soutien de nos partenaires, 40 adultes bénéficieront désormais de cours d’alphabétisation dans un cadre digne et adapté.",
    imageUrl: "/education.jpg",
    publishedAt: new Date("2026-11-15T00:00:00.000Z"),
  },
  {
    slug: "campagne-prevention-sanitaire-enfants",
    title: "Campagne de prévention sanitaire : 500 enfants sensibilisés",
    category: "Santé primaire",
    excerpt: "Notre équipe de santé communautaire a conduit une campagne de prévention dans 5 quartiers de Lomé, touchant plus de 500 enfants.",
    content: "Notre équipe de santé communautaire a conduit une campagne de prévention dans 5 quartiers de Lomé, touchant plus de 500 enfants.",
    imageUrl: "/santeprimaire.jpg",
    publishedAt: new Date("2026-11-02T00:00:00.000Z"),
  },
  {
    slug: "femmes-cooperative-agricole-golfe-7",
    title: "Formation en entrepreneuriat : 20 femmes créent leur coopérative",
    category: "Autonomisation",
    excerpt: "À l’issue de notre programme de 3 mois, 20 femmes de la commune du Golfe 7 ont officiellement créé leur première coopérative agricole.",
    content: "À l’issue de notre programme de 3 mois, 20 femmes de la commune du Golfe 7 ont officiellement créé leur première coopérative agricole.",
    imageUrl: "/autonomisation.png",
    publishedAt: new Date("2026-10-18T00:00:00.000Z"),
  },
];

async function main() {
  try {
    for (const item of announcements) {
      await prisma.announcement.upsert({ where: { id: item.id }, create: item, update: {} });
    }
    for (const item of articles) {
      await prisma.newsArticle.upsert({ where: { slug: item.slug }, create: item, update: {} });
    }
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
