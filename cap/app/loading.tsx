export default function Loading() {
  return (
    <section aria-busy="true" aria-live="polite" className="flex min-h-[55svh] items-center justify-center bg-cream-soft px-4 py-20">
      <div className="flex flex-col items-center text-center">
        <span aria-hidden="true" className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-forest/15 border-t-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-forest" />
        </span>
        <p className="mt-6 font-serif text-2xl font-bold text-forest">Un instant…</p>
        <p className="mt-2 text-sm text-terre-light">Nous préparons la suite avec vous.</p>
      </div>
    </section>
  );
}
