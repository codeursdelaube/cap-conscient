import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Pillars } from "@/components/sections/Pillars";
import { VolunteerCTA } from "@/components/sections/VolunteerCTA";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Events } from "@/components/sections/Events";
import { TeamSection } from "@/components/sections/TeamSection";
import { PresidentMessage } from "@/components/sections/PresidentMessage";
import { NewsSection } from "@/components/sections/NewsSection";
import { CallToAction } from "@/components/sections/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Stats />
      <Pillars />
      <VolunteerCTA />
      <Gallery />
      <Testimonials />
      <Events />
      <TeamSection />
      <PresidentMessage />
      <NewsSection />
      <CallToAction />
    </>
  );
}
