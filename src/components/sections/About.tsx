"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const expertise = [
  {
    number: "01",
    title: "Fashion",
    description: "Editorial looks, styling and fashion storytelling.",
  },
  {
    number: "02",
    title: "Lifestyle",
    description: "Authentic lifestyle content designed to feel natural.",
  },
  {
    number: "03",
    title: "Grooming",
    description: "Beauty, grooming and personal-care product content.",
  },
  {
    number: "04",
    title: "Tech",
    description: "Creative product features and technology reviews.",
  },
];

export default function About() {
  return (
    <section
      id="about"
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
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            SECTION LABEL
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center justify-center gap-4"
        >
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
            About The Creator
          </span>

          <span className="h-px w-10 bg-[var(--gold)]" />
        </motion.div>

        {/* =====================================================
            MAIN HEADING
        ====================================================== */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            text-center
            font-display
            text-5xl
            leading-none
            text-[var(--foreground)]
            md:text-7xl
            lg:text-8xl
          "
        >
          More than{" "}
          <span className="italic text-[var(--gold)]">
            Content.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-center
            font-sans
            text-sm
            leading-7
            text-[var(--muted)]
            md:text-base
          "
        >
          A creator-led personal brand built around authentic storytelling,
          premium visuals and content that connects with real audiences.
        </motion.p>

        {/* =====================================================
            CREATOR STORY
        ====================================================== */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">

          {/* =================================================
              PROFILE IMAGE
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[470px]"
          >
            {/* Glow */}
            <div
              className="
                pointer-events-none
                absolute
                -inset-6
                rounded-[35px]
                bg-[var(--gold)]
                opacity-[0.08]
                blur-3xl
              "
            />

            <div
              className="
                relative
                overflow-hidden
                rounded-[22px]
                border
                border-[var(--border)]
                bg-[var(--surface)]
                transition-all
                duration-500
                hover:border-[var(--border-hover)]
                hover:shadow-[0_25px_70px_rgba(201,162,39,0.10)]
              "
            >
              <Image
                src="/images/profile/about-profile.png"
                alt="Mo Sabir — The Sabir Life"
                width={900}
                height={1200}
                priority
                className="
                  h-auto
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-[1.02]
                "
              />

              {/* Image bottom label */}
              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  rounded-full
                  border
                  border-white/20
                  bg-black/30
                  px-4
                  py-2
                  backdrop-blur-md
                "
              >
                <span
                  className="
                    font-sans
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.3em]
                    text-white
                  "
                >
                  Mumbai · India
                </span>
              </div>
            </div>
          </motion.div>

          {/* =================================================
              STORY
          ================================================== */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="
              relative
              rounded-[22px]
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-8
              md:p-12
              lg:p-14
            "
          >
            {/* Small label */}
            <p
              className="
                mb-7
                font-sans
                text-[9px]
                font-bold
                uppercase
                tracking-[0.4em]
                text-[var(--gold)]
              "
            >
              The Story
            </p>

            {/* Main introduction */}
            <h3
              className="
                font-display
                text-3xl
                leading-tight
                text-[var(--foreground)]
                md:text-4xl
              "
            >
              Creating moments that feel{" "}
              <span className="italic text-[var(--gold)]">
                authentic.
              </span>
            </h3>

            <p
              className="
                mt-7
                font-sans
                text-base
                leading-[1.9]
                text-[var(--muted)]
                md:text-lg
              "
            >
              I'm{" "}
              <span className="font-semibold text-[var(--gold-light)]">
                Mo Sabir
              </span>
              , creator of{" "}
              <span className="italic text-[var(--gold-light)]">
                The Sabir Life
              </span>
              {" "}— a Mumbai-based fashion and lifestyle creator focused on
              cinematic storytelling, premium visuals and authentic product
              experiences.
            </p>

            <p
              className="
                mt-6
                font-sans
                text-base
                leading-[1.9]
                text-[var(--muted)]
                md:text-lg
              "
            >
              From fashion and grooming to lifestyle and technology, I create
              content that helps brands communicate with their audience in a
              way that feels natural, engaging and worth remembering.
            </p>

            {/* =================================================
                CREATOR DETAILS
            ================================================== */}
            <div
              className="
                mt-10
                grid
                grid-cols-2
                gap-5
                border-t
                border-[var(--border)]
                pt-8
              "
            >
              <div>
                <p
                  className="
                    font-sans
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.3em]
                    text-[var(--muted)]
                  "
                >
                  Based In
                </p>

                <p className="mt-2 font-display text-xl text-[var(--foreground)]">
                  Mumbai, India
                </p>
              </div>

              <div>
                <p
                  className="
                    font-sans
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.3em]
                    text-[var(--muted)]
                  "
                >
                  Community
                </p>

                <p className="mt-2 font-display text-xl text-[var(--foreground)]">
                  45.2K+
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              data-cursor
              className="
                mt-10
                inline-flex
                items-center
                rounded-full
                bg-[var(--gold)]
                px-7
                py-4
                font-sans
                text-[9px]
                font-bold
                uppercase
                tracking-[0.22em]
                text-[var(--background)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:brightness-110
                hover:shadow-[0_15px_40px_rgba(201,162,39,0.20)]
              "
            >
              WORK WITH ME →
            </a>

            {/* Decorative circle */}
            <div
              className="
                absolute
                right-7
                top-7
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-[var(--gold)]/40
              "
            >
              <div className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            CONTENT EXPERTISE
        ====================================================== */}
        <div className="mt-24">

          <div className="mb-10 flex items-end justify-between">
            <div>
              <p
                className="
                  font-sans
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.4em]
                  text-[var(--gold)]
                "
              >
                What I Create
              </p>

              <h3
                className="
                  mt-3
                  font-display
                  text-3xl
                  text-[var(--foreground)]
                  md:text-4xl
                "
              >
                Content with a{" "}
                <span className="italic text-[var(--gold)]">
                  purpose.
                </span>
              </h3>
            </div>
          </div>

          {/* Expertise cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {expertise.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="
                  group
                  rounded-[18px]
                  border
                  border-[var(--border)]
                  bg-[var(--surface)]
                  p-6
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:border-[var(--border-hover)]
                  hover:shadow-[0_20px_50px_rgba(201,162,39,0.08)]
                "
              >
                <div className="flex items-center justify-between">
                  <span
                    className="
                      font-display
                      text-2xl
                      text-[var(--gold)]
                    "
                  >
                    {item.number}
                  </span>

                  <span
                    className="
                      h-7
                      w-7
                      rounded-full
                      border
                      border-[var(--border)]
                      transition-all
                      duration-300
                      group-hover:border-[var(--gold)]
                    "
                  />
                </div>

                <h4
                  className="
                    mt-8
                    font-display
                    text-2xl
                    text-[var(--foreground)]
                    transition-colors
                    duration-300
                    group-hover:text-[var(--gold)]
                  "
                >
                  {item.title}
                </h4>

                <p
                  className="
                    mt-3
                    font-sans
                    text-sm
                    leading-6
                    text-[var(--muted)]
                  "
                >
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}