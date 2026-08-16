import Navbar from "@/components/Navbar";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Brands from "@/components/sections/Brands";
import Contact from "@/components/sections/Contact";
import Cursor from "@/components/ui/Cursor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* =========================
          CUSTOM CURSOR
      ========================== */}
      <Cursor />

      {/* =========================
          NAVBAR
      ========================== */}
      <Navbar />

      {/* =========================
          HERO SECTION
      ========================== */}
      <section
        id="home"
        className="
          relative
          flex
          min-h-screen
          items-center
          justify-center
          overflow-hidden
          bg-[var(--background)]
          px-6
          pt-[110px]
          pb-10
          transition-colors
          duration-500
        "
      >
        {/* Subtle Background Glow */}
        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[500px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[var(--gold)]
            opacity-[0.035]
            blur-[120px]
          "
        />

        <div
          className="
            relative
            z-10
            flex
            w-full
            max-w-6xl
            flex-col
            items-center
            text-center
          "
        >
          {/* =========================
              AVAILABILITY
          ========================== */}
          <div
            className="
              mb-6
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-[var(--border)]
              bg-[var(--surface)]
              px-5
              py-2.5
              transition-all
              duration-500
              hover:border-[var(--border-hover)]
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                  absolute
                  inline-flex
                  h-full
                  w-full
                  animate-ping
                  rounded-full
                  bg-[var(--gold)]
                  opacity-50
                "
              />

              <span
                className="
                  relative
                  inline-flex
                  h-2
                  w-2
                  rounded-full
                  bg-[var(--gold)]
                "
              />
            </span>

            <span
              className="
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.3em]
                text-[var(--gold)]
              "
            >
              Available for Collaborations
            </span>
          </div>

          {/* =========================
              LOCATION / CREATOR
          ========================== */}
          <p
            className="
              mb-5
              font-sans
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.4em]
              text-[var(--gold)]
              md:text-xs
            "
          >
            ✧ Mumbai · UGC Creator
          </p>

          {/* =========================
              MAIN TITLE
          ========================== */}
          <h1
            className="
              font-display
              text-[64px]
              leading-[0.8]
              text-[var(--foreground)]
              sm:text-[82px]
              md:text-[110px]
              lg:text-[135px]
            "
          >
            THE{" "}
            <span className="italic text-[var(--gold)]">
              SABIR
            </span>
            <br />
            LIFE
          </h1>

          {/* =========================
              CREATOR HANDLE
          ========================== */}
          <a
            href="https://www.instagram.com/thesabirlife"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="
              mt-5
              font-sans
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.3em]
              text-[var(--muted)]
              transition-colors
              duration-300
              hover:text-[var(--gold)]
            "
          >
            @thesabirlife ↗
          </a>

          {/* =========================
              CATEGORIES
          ========================== */}
          <p
            className="
              mt-5
              font-sans
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.3em]
              text-[var(--muted)]
              sm:text-[11px]
              md:text-xs
              md:tracking-[0.4em]
            "
          >
            FASHION · LIFESTYLE · GROOMING · TECH REVIEWS
          </p>

          {/* =========================
              FOLLOWERS
          ========================== */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-[var(--gold)] opacity-50" />

            <p
              className="
                font-display
                text-3xl
                text-[var(--gold)]
                md:text-4xl
              "
            >
              45.2K+
            </p>

            <span
              className="
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[var(--muted)]
              "
            >
              Followers
            </span>

            <span className="h-px w-8 bg-[var(--gold)] opacity-50" />
          </div>

          {/* =========================
              CTA BUTTONS
          ========================== */}
          <div
            className="
              mt-7
              flex
              flex-col
              items-center
              justify-center
              gap-4
              sm:flex-row
            "
          >
            {/* Work With Me */}
            <a
              href="#contact"
              data-cursor
              className="
                rounded-full
                bg-[var(--gold-light)]
                px-8
                py-4
                font-sans
                text-[10px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-[var(--background)]
                transition-all
                duration-300
                hover:brightness-110
                hover:shadow-[0_0_35px_rgba(201,162,39,0.2)]
              "
            >
              WORK WITH ME →
            </a>

            {/* View Portfolio */}
            <a
              href="#portfolio"
              data-cursor
              className="
                rounded-full
                border
                border-[var(--gold)]
                px-8
                py-4
                font-sans
                text-[10px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-[var(--gold)]
                transition-all
                duration-300
                hover:bg-[var(--gold)]
                hover:text-[var(--background)]
              "
            >
              VIEW PORTFOLIO →
            </a>
          </div>

          {/* =========================
              SOCIAL LINKS
          ========================== */}
          <div className="mt-6 flex items-center gap-5">
            <a
              href="https://www.instagram.com/thesabirlife"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="
                font-sans
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[var(--muted)]
                transition-colors
                hover:text-[var(--gold)]
              "
            >
              Instagram ↗
            </a>

            <span className="h-3 w-px bg-[var(--border)]" />

            <a
              href="https://youtube.com/@thesabirlife"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="
                font-sans
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[var(--muted)]
                transition-colors
                hover:text-[var(--gold)]
              "
            >
              YouTube ↗
            </a>

            <span className="h-3 w-px bg-[var(--border)]" />

            <a
              href="https://www.facebook.com/thesabirlifeofficial"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="
                font-sans
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.25em]
                text-[var(--muted)]
                transition-colors
                hover:text-[var(--gold)]
              "
            >
              Facebook ↗
            </a>
          </div>

          {/* =========================
              SCROLL INDICATOR
          ========================== */}
          <a
            href="#about"
            data-cursor
            aria-label="Scroll to About section"
            className="
              group
              mt-7
              flex
              flex-col
              items-center
            "
          >
            <span
              className="
                font-sans
                text-[9px]
                font-semibold
                tracking-[0.45em]
                text-[var(--muted)]
                transition-colors
                duration-300
                group-hover:text-[var(--gold)]
              "
            >
              SCROLL
            </span>

            <span
              className="
                mt-2
                inline-block
                text-lg
                text-[var(--gold)]
                animate-scroll-arrow
              "
            >
              ↓
            </span>
          </a>
        </div>
      </section>

      {/* =========================
          ABOUT
      ========================== */}
      <About />

      {/* =========================
          STATS
      ========================== */}
      <Stats />

      {/* =========================
          SERVICES
      ========================== */}
      <Services />

      {/* =========================
          PORTFOLIO
      ========================== */}
      <Portfolio />

      {/* =========================
          BRANDS
      ========================== */}
      <Brands />

      {/* =========================
          CONTACT
      ========================== */}
      <Contact />

      {/* =========================
          FOOTER
      ========================== */}
      <Footer />
    </>
  );
}