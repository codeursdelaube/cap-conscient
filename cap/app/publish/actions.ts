"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, createAdminSession, isAdmin, passwordsMatch } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";

function value(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export async function logIn(formData: FormData) {
  const email = value(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "").trim().normalize("NFC");
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD?.trim().normalize("NFC");
  if (
    !expectedEmail || expectedEmail.length > 254 ||
    !expectedPassword || expectedPassword.length < 16 || expectedPassword.length > 1024 ||
    !process.env.ADMIN_SESSION_SECRET || Buffer.byteLength(process.env.ADMIN_SESSION_SECRET, "utf8") < 32
  ) {
    redirect("/publish?erreur=configuration");
  }
  if (email.length > 254 || password.length > 1024) {
    redirect("/publish?erreur=identifiants");
  }
  if (email !== expectedEmail || !passwordsMatch(password, expectedPassword)) {
    redirect("/publish?erreur=identifiants");
  }
  await createAdminSession();
  redirect("/publish/gestion");
}

export async function logOut() {
  await clearAdminSession();
  redirect("/publish");
}

function requireAdmin() {
  return isAdmin().then((authorized) => {
    if (!authorized) redirect("/publish?erreur=session");
  });
}

export async function createAnnouncement(formData: FormData) {
  await requireAdmin();
  const title = value(formData, "title");
  const description = value(formData, "description");
  const location = value(formData, "location");
  const date = value(formData, "eventDate");
  if (!title || title.length > 140 || !description || description.length > 1500 || !location || location.length > 160 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) redirect("/publish/gestion?erreur=annonce");

  try {
    await getPrisma().announcement.create({
      data: { title, description, location, eventDate: new Date(`${date}T00:00:00.000Z`) },
    });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/agenda");
  redirect("/publish/gestion?ok=annonce");
}

export async function setAnnouncementPublished(formData: FormData) {
  await requireAdmin();
  const id = value(formData, "id");
  const published = value(formData, "published") === "true";
  if (!id) redirect("/publish/gestion?erreur=annonce");
  try {
    await getPrisma().announcement.update({ where: { id }, data: { published } });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/agenda");
  redirect("/publish/gestion?ok=annonce");
}

export async function deleteAnnouncement(formData: FormData) {
  await requireAdmin();
  const id = value(formData, "id");
  if (!id) redirect("/publish/gestion?erreur=annonce");
  try {
    await getPrisma().announcement.delete({ where: { id } });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/agenda");
  redirect("/publish/gestion?ok=annonce");
}

async function uploadNewsImage(file: File) {
  const baseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "actualites";
  if (!baseUrl || !secretKey) throw new Error("La configuration Supabase Storage est incomplète.");
  if (!file.size || file.size > 5 * 1024 * 1024) throw new Error("L’image doit faire 5 Mo maximum.");
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("Formats acceptés : JPG, PNG ou WebP.");

  const signature = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isJpeg = file.type === "image/jpeg" && signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff;
  const isPng = file.type === "image/png" &&
    signature.slice(0, 8).join(",") === "137,80,78,71,13,10,26,10";
  const isWebp = file.type === "image/webp" &&
    new TextDecoder().decode(signature.slice(0, 4)) === "RIFF" &&
    new TextDecoder().decode(signature.slice(8, 12)) === "WEBP";
  if (!isJpeg && !isPng && !isWebp) throw new Error("Le fichier ne correspond pas à un format image accepté.");

  const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const objectPath = `${new Date().getUTCFullYear()}/${randomUUID()}.${extension}`;
  const upload = await fetch(`${baseUrl}/storage/v1/object/${bucket}/${objectPath}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      apikey: secretKey,
      "Content-Type": file.type,
      "x-upsert": "false",
    },
    body: await file.arrayBuffer(),
  });
  if (!upload.ok) throw new Error("L’envoi de l’image vers Supabase a échoué.");
  return `${baseUrl}/storage/v1/object/public/${bucket}/${objectPath}`;
}

function makeSlug(title: string) {
  return `${title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${randomUUID().slice(0, 8)}`;
}

export async function createNewsArticle(formData: FormData) {
  await requireAdmin();
  const title = value(formData, "title");
  const category = value(formData, "category");
  const excerpt = value(formData, "excerpt");
  const content = value(formData, "content");
  const image = formData.get("image");
  if (!title || title.length > 180 || !category || category.length > 80 || !excerpt || excerpt.length > 500 || !content || content.length > 12000 || !(image instanceof File)) redirect("/publish/gestion?erreur=actualite");
  if (image.size > 5 * 1024 * 1024) redirect("/publish/gestion?erreur=image-taille");
  if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) redirect("/publish/gestion?erreur=image-format");
  let imageUrl: string;
  try {
    imageUrl = await uploadNewsImage(image);
  } catch {
    redirect("/publish/gestion?erreur=image-service");
  }
  try {
    await getPrisma().newsArticle.create({
      data: { title, slug: makeSlug(title), category, excerpt, content, imageUrl },
    });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/actualites");
  redirect("/publish/gestion?ok=actualite");
}

export async function setNewsPublished(formData: FormData) {
  await requireAdmin();
  const id = value(formData, "id");
  const published = value(formData, "published") === "true";
  if (!id) redirect("/publish/gestion?erreur=actualite");
  try {
    await getPrisma().newsArticle.update({ where: { id }, data: { published } });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/actualites");
  redirect("/publish/gestion?ok=actualite");
}

export async function deleteNewsArticle(formData: FormData) {
  await requireAdmin();
  const id = value(formData, "id");
  if (!id) redirect("/publish/gestion?erreur=actualite");
  try {
    await getPrisma().newsArticle.delete({ where: { id } });
  } catch {
    redirect("/publish/gestion?erreur=publication");
  }
  revalidatePath("/");
  revalidatePath("/actualites");
  redirect("/publish/gestion?ok=actualite");
}
