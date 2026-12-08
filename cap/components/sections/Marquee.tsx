const values = ["Éveil", "Éducation", "Leadership", "Santé", "Environnement", "Autonomisation", "Communauté"];

function Star() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="shrink-0 text-gold">
      <path
        fill="currentColor"
        d="M12 0l2.2 7.8L22 5.6l-5.4 6.4L22 18.4l-7.8-2.2L12 24l-2.2-7.8L2 18.4l5.4-6.4L2 5.6l7.8 2.2z"
      />
    </svg>
  );
}

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {values.map((v) => (
        <li key={v} className="flex items-center gap-10">
          <span className="font-serif text-3xl italic text-forest md:text-4xl">{v}</span>
          <Star />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Nos valeurs" className="marquee-pause overflow-hidden py-10 md:py-14">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
