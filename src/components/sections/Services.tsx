const services = [
  {
    icon: "▦",
    title: "Instagram Reels",
    description:
      "Scroll-stopping short-form content crafted for reach and retention.",
  },
  {
    icon: "▣",
    title: "UGC Videos",
    description:
      "Authentic, native-feel product content that converts audiences.",
  },
  {
    icon: "☆",
    title: "Product Reviews",
    description:
      "Honest, elegant reviews that build trust with your buyers.",
  },
  {
    icon: "♧",
    title: "Fashion Styling",
    description:
      "Editorial styling & lookbook direction with a modern edge.",
  },
  {
    icon: "⚑",
    title: "Brand Promotions",
    description:
      "Full-funnel promotional campaigns from teaser to conversion.",
  },
  {
    icon: "▣",
    title: "Event Coverage",
    description:
      "Cinematic on-ground coverage for launches, shows and activations.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[var(--background)] px-6 py-24 text-[var(--foreground)] transition-colors duration-500 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* =========================
            SECTION LABEL
        ========================== */}
        <div className="mb-5 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[var(--gold)]" />

          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
            What I Offer
          </span>

          <span className="h-px w-10 bg-[var(--gold)]" />
        </div>

        {/* =========================
            HEADING
        ========================== */}
        <h2 className="text-center font-display text-5xl leading-none text-[var(--foreground)] transition-colors duration-500 md:text-6xl lg:text-7xl">
          Signature{" "}
          <span className="italic text-[var(--gold)]">
            Services
          </span>
        </h2>

        {/* =========================
            SERVICES GRID
        ========================== */}
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="
                group relative min-h-[225px] overflow-hidden
                rounded-[17px]
                border border-[var(--border)]
                bg-[var(--surface)]
                p-7
                transition-all duration-500
                hover:-translate-y-1
                hover:border-[var(--border-hover)]
                hover:shadow-[0_20px_60px_rgba(201,162,39,0.12)]
              "
            >

              {/* =========================
                  ICON
              ========================== */}
              <div
                className="
                  mb-7 flex h-14 w-14 items-center justify-center
                  rounded-[15px]
                  border border-[var(--border)]
                  bg-[var(--surface-light)]
                  transition-all duration-300
                  group-hover:border-[var(--gold)]
                  group-hover:bg-[var(--gold)]/10
                "
              >
                <span className="font-sans text-2xl text-[var(--gold)]">
                  {service.icon}
                </span>
              </div>

              {/* =========================
                  TITLE
              ========================== */}
              <h3 className="font-display text-2xl text-[var(--foreground)] transition-colors duration-500">
                {service.title}
              </h3>

              {/* =========================
                  DESCRIPTION
              ========================== */}
              <p className="mt-4 max-w-[290px] font-sans text-sm leading-6 text-[var(--muted)] transition-colors duration-500">
                {service.description}
              </p>

              {/* =========================
                  HOVER ACCENT
              ========================== */}
              <div className="absolute bottom-0 left-0 h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}