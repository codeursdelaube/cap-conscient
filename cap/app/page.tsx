import { connection } from "next/server";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Pillars } from "@/components/sections/Pillars";
import { VolunteerCTA } from "@/components/sections/VolunteerCTA";
import { TeamSection } from "@/components/sections/TeamSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { CallToAction } from "@/components/sections/CallToAction";
import { getAnnouncements, getLatestNews } from "@/data/content";

export const instant = false;

export default async function HomePage() {
  await connection();
  const [announcements, articles] = await Promise.all([getAnnouncements(5), getLatestNews(10)]);
  return (
    <>
      <Hero announcements={announcements} />
      <Marquee />
      <About />
      <Stats />
      <Pillars />
      <VolunteerCTA />
      <TeamSection />
      <NewsSection articles={articles} />
      <CallToAction />
    </>
  );
}
