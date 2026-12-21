-- The website reads and writes these tables through the server-side Prisma
-- connection. Keep the Supabase Data API roles from accessing them directly.
ALTER TABLE "announcements" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "news_articles" ENABLE ROW LEVEL SECURITY;
