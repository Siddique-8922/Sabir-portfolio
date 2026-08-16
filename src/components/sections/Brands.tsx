"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const brands = [
  {
    name: "ZARA",
    type: "Fashion",
    image: "/images/brands/zara.png",
  },
  {
    name: "BRILAN PROFESSIONAL",
    type: "Brand Collaboration",
    image: "/images/brands/brilan.png",
  },
  {
    name: "ROSEBRITE",
    type: "Premium Cosmetics",
    image: "/images/brands/rosebrite.png",
  },
  {
    name: "BENTICA",
    type: "Skincare",
    image: "/images/brands/bentica.png",
  },
  {
    name: "EVALAXY",
    type: "Brand Collaboration",
    image: "/images/brands/evalaxy.png",
  },
  {
    name: "ADIL QADRI",
    type: "Perfume",
    image: "/images/brands/adil.png",
    status: "Collaboration in Progress",
  },
];

export default function Brands() {
  return (
    <section
      id="brands"
      className="
        relative
        overflow-hidden
        bg-[var(--background)]
        px-6
        py-24
        transition-colors
        duration-500
        md:py-32
      "
    >
      {/* =========================
          DECORATIVE BACKGROUND
      ========================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-20
          h-[300px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-[var(--gold)]/[0.035]
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-6xl">

        {/* =========================
            SECTION HEADER
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Label */}

          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[var(--gold)] opacity-60" />

            <p
              className="
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.45em]
                text-[var(--gold)]
              "
            >
              Brand Work
            </p>

            <span className="h-px w-10 bg-[var(--gold)] opacity-60" />
          </div>

          {/* Heading */}

          <h2
            className="
              font-display
              text-5xl
              leading-[0.95]
              text-[var(--foreground)]
              transition-colors
              duration-500
              sm:text-6xl
              md:text-7xl
              lg:text-8xl
            "
          >
            Featured{" "}
            <span className="italic text-[var(--gold)]">
              Brands
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-7
              max-w-2xl
              font-sans
              text-sm
              leading-7
              text-[var(--muted)]
              transition-colors
              duration-500
              md:text-base
            "
          >
            A selection of brands I&apos;ve collaborated with across
            fashion, grooming, beauty, skincare, fragrance and
            technology.
          </p>
        </motion.div>

        {/* =========================
            BRAND GRID
        ========================== */}

        <div
          className="
            mx-auto
            mt-16
            grid
            max-w-6xl
            grid-cols-1
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {brands.map((brand, index) => (
            <motion.article
              key={brand.name}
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
                duration: 0.6,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="group"
            >
              {/* =========================
                  IMAGE CARD
              ========================== */}

              <div
                className="
                  relative
                  aspect-[16/9]
                  overflow-hidden
                  rounded-[18px]
                  border
                  border-[var(--border)]
                  bg-[var(--surface)]
                  transition-all
                  duration-500
                  group-hover:-translate-y-1
                  group-hover:border-[var(--border-hover)]
                  group-hover:shadow-[0_25px_70px_rgba(201,162,39,0.10)]
                "
              >
                {/* Brand Image */}

                <Image
                  src={brand.image}
                  alt={`${brand.name} brand collaboration`}
                  fill
                  sizes="
                    (max-width: 640px) 100vw,
                    (max-width: 1024px) 50vw,
                    33vw
                  "
                  className="
                    object-contain
                    p-8
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.04]
                  "
                  priority={index < 3}
                />

                {/* =========================
                    TOP RIGHT INDICATOR
                ========================== */}

                <div
                  className="
                    absolute
                    right-4
                    top-4
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[var(--border)]
                    bg-[var(--background)]/80
                    backdrop-blur-md
                  "
                >
                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      bg-[var(--gold)]
                      shadow-[0_0_10px_rgba(201,162,39,0.5)]
                    "
                  />
                </div>

                {/* =========================
                    ADIL STATUS
                ========================== */}

                {brand.status && (
                  <div
                    className="
                      absolute
                      bottom-4
                      left-4
                      rounded-full
                      border
                      border-[var(--gold)]/30
                      bg-[var(--background)]/85
                      px-3
                      py-1.5
                      backdrop-blur-md
                    "
                  >
                    <span
                      className="
                        font-sans
                        text-[7px]
                        font-semibold
                        uppercase
                        tracking-[0.2em]
                        text-[var(--gold)]
                      "
                    >
                      {brand.status}
                    </span>
                  </div>
                )}
              </div>

              {/* =========================
                  BRAND INFORMATION
              ========================== */}

              <div className="px-1 pt-5">
                <div className="flex items-start justify-between gap-4">

                  <div>
                    <h3
                      className="
                        font-display
                        text-xl
                        leading-tight
                        text-[var(--foreground)]
                        transition-colors
                        duration-300
                        group-hover:text-[var(--gold)]
                        md:text-2xl
                      "
                    >
                      {brand.name}
                    </h3>

                    <p
                      className="
                        mt-2
                        font-sans
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.3em]
                        text-[var(--muted)]
                      "
                    >
                      {brand.type}
                    </p>
                  </div>

                  {/* Arrow */}

                  <span
                    className="
                      mt-1
                      translate-x-0
                      font-sans
                      text-sm
                      text-[var(--gold)]
                      opacity-0
                      transition-all
                      duration-300
                      group-hover:translate-x-1
                      group-hover:opacity-100
                    "
                  >
                    ↗
                  </span>

                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* =========================
            COLLABORATION CTA
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="mt-20 text-center"
        >
          <p
            className="
              mb-6
              font-sans
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.4em]
              text-[var(--muted)]
            "
          >
            Interested in collaborating?
          </p>

          <a
            href="#contact"
            data-cursor
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              border
              border-[var(--gold)]
              px-9
              py-4
              font-sans
              text-[10px]
              font-bold
              uppercase
              tracking-[0.22em]
              text-[var(--gold)]
              transition-all
              duration-300
              hover:bg-[var(--gold)]
              hover:text-[var(--background)]
              hover:shadow-[0_0_35px_rgba(201,162,39,0.15)]
            "
          >
            LET&apos;S WORK TOGETHER
            <span className="ml-2">→</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}