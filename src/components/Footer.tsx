export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="font-display text-3xl tracking-[0.18em] text-[var(--foreground)]">
              THE SABIR LIFE
            </h2>

            <p className="mt-5 font-sans text-sm text-[var(--muted)]">
              Fashion · Lifestyle · Grooming · Tech
            </p>

            <p className="mt-3 font-sans text-[9px] font-semibold uppercase tracking-[0.35em] text-[var(--gold)]">
              Mumbai · India
            </p>
          </div>

          {/* Social */}
          <div>
            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
              Follow The Journey
            </p>

            <div className="mt-6 space-y-4">

              <a
                href="https://www.instagram.com/thesabirlife"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="group flex items-center justify-between border-b border-[var(--border)] pb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--gold)]"
              >
                <span>Instagram</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href="https://youtube.com/@thesabirlife"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="group flex items-center justify-between border-b border-[var(--border)] pb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--gold)]"
              >
                <span>YouTube</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href="https://www.facebook.com/thesabirlifeofficial"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="group flex items-center justify-between border-b border-[var(--border)] pb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--gold)]"
              >
                <span>Facebook</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

            </div>
          </div>

          {/* Collaboration */}
          <div>
            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
              Collaborations
            </p>

            <h3 className="mt-6 font-display text-3xl leading-tight text-[var(--foreground)]">
              Let&apos;s create something{" "}
              <span className="italic text-[var(--gold)]">
                memorable.
              </span>
            </h3>

            <a
              href="#contact"
              data-cursor
              className="mt-7 inline-flex rounded-full bg-[var(--gold)] px-7 py-3.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--background)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              WORK WITH ME →
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-[var(--border)] pt-6">

          <div className="flex flex-col gap-3 font-sans text-[9px] font-semibold uppercase tracking-[0.25em] text-[var(--muted)] md:flex-row md:items-center md:justify-between">

            <p>
              © 2026 The Sabir Life
            </p>

            <p>
              All Rights Reserved
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}