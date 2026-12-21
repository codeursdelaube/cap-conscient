-- Registration data contains personal details. Expose it only through the
-- authenticated server-side Prisma connection, not through the Supabase Data API.
ALTER TABLE "registrations" ENABLE ROW LEVEL SECURITY;
