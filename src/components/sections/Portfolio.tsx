"use client";

import { motion } from "framer-motion";

const portfolioItems = [
  {
    image: "/images/portfolio/portfolio-1.jpg",
    title: "Studio Portrait",
    category: "Fashion",
    number: "01",
  },
  {
    image: "/images/portfolio/portfolio-2.jpg",
    title: "Emerald Overshirt",
    category: "Fashion",
    number: "02",
  },
  {
    image: "/images/portfolio/portfolio-3.jpg",
    title: "Midnight Mood",
    category: "Lifestyle",
    number: "03",
  },
  {
    image: "/images/portfolio/portfolio-4.jpg",
    title: "Signature Frame",
    category: "Portrait",
    number: "04",
  },
  {
    image: "/images/portfolio/portfolio-5.jpg",
    title: "Luxury Detail",
    category: "Lifestyle",
    number: "05",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="
        bg-[var(--background)]
        px-6
        py-24
        text-[var(--foreground)]
        transition-colors
        duration-500
        md:py-32
      "
    >
      {/* =========================
          SECTION HEADER
      ========================== */}
      <div className="mx-auto mb-16 max-w-6xl text-center">
        {/* Label */}
        <div className="mb-5 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[var(--gold)]" />

          <span
            className="
              font-sans
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.4em]
              text-[var(--gold)]
            "
          >
            Selected Work
          </span>

          <span className="h-px w-10 bg-[var(--gold)]" />
        </div>

        {/* Heading */}
        <h2
          className="
            font-display
            text-5xl
            leading-none
            text-[var(--foreground)]
            md:text-7xl
          "
        >
          The{" "}
          <span className="italic text-[var(--gold)]">
            Portfolio
          </span>
        </h2>

        {/* Description */}
        <p
          className="
            mx-auto
            mt-6
            max-w-xl
            font-sans
            text-sm
            leading-7
            text-[var(--muted)]
          "
        >
          A collection of fashion, lifestyle, grooming and visual
          stories created for brands and audiences.
        </p>
      </div>

      {/* =========================
          PORTFOLIO GRID
      ========================== */}
      <div
        className="
          mx-auto
          grid
          max-w-6xl
          grid-cols-1
          gap-5
          md:grid-cols-3
        "
      >
        {/* COLUMN 1 */}
        <div className="flex flex-col gap-5">
          <PortfolioCard
            item={portfolioItems[0]}
            height="h-[480px] md:h-[520px]"
          />

          <PortfolioCard
            item={portfolioItems[3]}
            height="h-[380px] md:h-[430px]"
          />
        </div>

        {/* COLUMN 2 */}
        <div className="flex flex-col gap-5">
          <PortfolioCard
            item={portfolioItems[1]}
            height="h-[480px] md:h-[520px]"
          />

          <PortfolioCard
            item={portfolioItems[4]}
            height="h-[380px] md:h-[430px]"
          />
        </div>

        {/* COLUMN 3 */}
        <div className="flex flex-col gap-5">
          <PortfolioCard
            item={portfolioItems[2]}
            height="h-[480px] md:h-[520px]"
          />

          {/* Coming Soon */}
          <div
            className="
              hidden
              h-[380px]
              items-center
              justify-center
              rounded-[18px]
              border
              border-dashed
              border-[var(--border)]
              md:flex
            "
          >
            <div className="text-center">
              <span
                className="
                  font-sans
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.35em]
                  text-[var(--muted)]
                "
              >
                More Work
              </span>

              <p
                className="
                  mt-3
                  font-display
                  text-2xl
                  italic
                  text-[var(--gold)]
                "
              >
                Coming Soon
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          PORTFOLIO CTA
      ========================== */}
      <div className="mt-16 text-center">
        <p
          className="
            mb-5
            font-sans
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.35em]
            text-[var(--muted)]
          "
        >
          Want to see more?
        </p>

        <a
          href="https://www.instagram.com/thesabirlife"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          className="
            inline-flex
            items-center
            gap-3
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
            hover:shadow-[0_0_30px_rgba(201,162,39,0.15)]
          "
        >
          VIEW MORE ON INSTAGRAM ↗
        </a>
      </div>
    </section>
  );
}

/* =========================================================
   PORTFOLIO CARD
========================================================= */

function PortfolioCard({
  item,
  height,
}: {
  item: {
    image: string;
    title: string;
    category: string;
    number: string;
  };
  height: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className={`
        group
        relative
        ${height}
        overflow-hidden
        rounded-[18px]
        border
        border-[var(--border)]
        bg-[var(--surface)]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[var(--border-hover)]
        hover:shadow-[0_20px_60px_rgba(201,162,39,0.12)]
      `}
    >
      {/* =========================
          IMAGE
      ========================== */}

      <img
        src={item.image}
        alt={`${item.title} — ${item.category}`}
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-105
        "
      />

      {/* =========================
          DARK OVERLAY
      ========================== */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/90
          via-black/20
          to-transparent
          opacity-60
          transition-opacity
          duration-500
          group-hover:opacity-90
        "
      />

      {/* =========================
          TOP NUMBER
      ========================== */}
      <div
        className="
          absolute
          left-5
          top-5
          z-10
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full
          border
          border-white/20
          bg-black/20
          backdrop-blur-sm
        "
      >
        <span
          className="
            font-sans
            text-[8px]
            font-semibold
            tracking-[0.15em]
            text-white
          "
        >
          {item.number}
        </span>
      </div>

      {/* =========================
          GOLD CORNER
      ========================== */}
      <div
        className="
          absolute
          right-5
          top-5
          z-10
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-full
          border
          border-[var(--gold)]/40
          bg-black/20
          backdrop-blur-sm
          transition-all
          duration-500
          group-hover:border-[var(--gold)]
        "
      >
        <span
          className="
            h-1.5
            w-1.5
            rounded-full
            bg-[var(--gold)]
          "
        />
      </div>

      {/* =========================
          BOTTOM INFORMATION
      ========================== */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          z-10
          p-6
          translate-y-2
          opacity-100
          transition-all
          duration-500
          md:translate-y-4
          md:opacity-0
          md:group-hover:translate-y-0
          md:group-hover:opacity-100
        "
      >
        <p
          className="
            mb-2
            font-sans
            text-[8px]
            font-bold
            uppercase
            tracking-[0.35em]
            text-[var(--gold)]
          "
        >
          {item.category}
        </p>

        <h3
          className="
            font-display
            text-2xl
            text-white
            md:text-3xl
          "
        >
          {item.title}
        </h3>

        <div
          className="
            mt-4
            h-px
            w-10
            bg-[var(--gold)]
            transition-all
            duration-500
            group-hover:w-20
          "
        />
      </div>

      {/* =========================
          GOLD BORDER
      ========================== */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[18px]
          border
          border-transparent
          transition-all
          duration-500
          group-hover:border-[var(--gold)]/60
        "
      />
    </motion.div>
  );
}