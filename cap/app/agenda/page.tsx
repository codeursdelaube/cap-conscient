import type { Metadata } from "next";
import { connection } from "next/server";
import { Events } from "@/components/sections/Events";
import { getAnnouncements } from "@/data/content";

export const instant = false;

export const metadata: Metadata = {
  title: "Agenda — CAP CONSCIENT",
  description:
    "Retrouvez tous les prochains rendez-vous, journées et événements de CAP CONSCIENT à Lomé, Togo.",
};

export default async function AgendaPage() {
  await connection();
  const announcements = await getAnnouncements();
  return (
    <>
      <section className="relative min-h-[36vh] flex items-end pb-14 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#06241A]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-36">
          <p className="text-[#D4AF37] font-sans text-xs tracking-[0.4em] uppercase mb-4">
            Agenda
          </p>
          <h1 className="font-serif font-bold tracking-tight text-4xl md:text-6xl text-[#F5EEDC]">
            Nos prochains rendez-vous
          </h1>
        </div>
      </section>
      <div className="bg-[#FAF6EC] py-10 md:py-14">
        <Events events={announcements} />
      </div>
    </>
  );
}
