import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://capconscient.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/a-propos", changeFrequency: "monthly", priority: 0.8 },
    { path: "/actions", changeFrequency: "weekly", priority: 0.9 },
    { path: "/agenda", changeFrequency: "weekly", priority: 0.8 },
    { path: "/equipe", changeFrequency: "monthly", priority: 0.7 },
    { path: "/mot-du-president", changeFrequency: "monthly", priority: 0.7 },
    { path: "/galerie", changeFrequency: "monthly", priority: 0.7 },
    { path: "/temoignages", changeFrequency: "monthly", priority: 0.6 },
    { path: "/actualites", changeFrequency: "weekly", priority: 0.8 },
    { path: "/agir", changeFrequency: "weekly", priority: 0.9 },
    { path: "/adhesion", changeFrequency: "monthly", priority: 0.8 },
    { path: "/benevolat", changeFrequency: "monthly", priority: 0.8 },
    { path: "/faire-un-don", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: "2026-12-15",
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
