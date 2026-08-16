export default function Stats() {
  return (
    <section
      id="stats"
      className="bg-[var(--background)] px-6 py-20 text-[var(--foreground)] transition-colors duration-500 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">

        {/* =========================
            45K+
        ========================== */}
        <div
          className="
            flex min-h-[150px] flex-col items-center justify-center
            rounded-[18px]
            border border-[var(--border)]
            bg-[var(--surface)]
            px-6 py-8 text-center
            transition-all duration-500
            hover:-translate-y-1
            hover:border-[var(--border-hover)]
            hover:shadow-[0_20px_60px_rgba(201,162,39,0.08)]
          "
        >
          <h3 className="font-display text-4xl text-[var(--gold)] transition-colors duration-500 md:text-5xl">
            45K+
          </h3>

          <p className="mt-3 font-sans text-[9px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
            Engaged Followers
          </p>
        </div>

        {/* =========================
            CONTENT NICHES
        ========================== */}
        <div
          className="
            flex min-h-[150px] flex-col items-center justify-center
            rounded-[18px]
            border border-[var(--border)]
            bg-[var(--surface)]
            px-6 py-8 text-center
            transition-all duration-500
            hover:-translate-y-1
            hover:border-[var(--border-hover)]
            hover:shadow-[0_20px_60px_rgba(201,162,39,0.08)]
          "
        >
          <h3 className="font-display text-3xl leading-tight text-[var(--gold)] transition-colors duration-500 md:text-4xl">
            Fashion · Lifestyle ·
            <br />
            Grooming
          </h3>

          <p className="mt-3 font-sans text-[9px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
            Content Niches
          </p>
        </div>

        {/* =========================
            UGC CREATOR
        ========================== */}
        <div
          className="
            flex min-h-[150px] flex-col items-center justify-center
            rounded-[18px]
            border border-[var(--border)]
            bg-[var(--surface)]
            px-6 py-8 text-center
            transition-all duration-500
            hover:-translate-y-1
            hover:border-[var(--border-hover)]
            hover:shadow-[0_20px_60px_rgba(201,162,39,0.08)]
          "
        >
          <h3 className="font-display text-4xl text-[var(--gold)] transition-colors duration-500 md:text-5xl">
            UGC Creator
          </h3>

          <p className="mt-3 font-sans text-[9px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
            Brand-Ready
          </p>
        </div>

      </div>
    </section>
  );
}