"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({
    type: "",
    message: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus({
      type: "",
      message: "",
    });

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const brand = formData.get("brand")?.toString().trim();
    const collaboration = formData.get("collaboration")?.toString();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !brand || !collaboration || !message) {
      setIsSubmitting(false);

      setStatus({
        type: "error",
        message: "Please fill in all fields before submitting.",
      });

      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          brand,
          collaboration,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          "Your collaboration request has been received. Thank you!",
      });

      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-[var(--background)]
        px-6
        py-24
        text-[var(--foreground)]
        transition-colors
        duration-500
        md:py-32
      "
    >
      {/* Decorative Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[var(--gold)]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* =========================
            HEADING
        ========================== */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-5">
            <span className="h-px w-12 bg-[var(--gold)]" />

            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.45em] text-[var(--gold)]">
              Let&apos;s Create
            </p>

            <span className="h-px w-12 bg-[var(--gold)]" />
          </div>

          <h2 className="font-display text-5xl leading-none text-[var(--foreground)] md:text-7xl lg:text-8xl">
            Work{" "}
            <span className="italic text-[var(--gold)]">
              With Me
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl font-sans text-sm leading-7 text-[var(--muted)] md:text-base">
            Have a brand, campaign or creative idea in mind?
            Let&apos;s turn it into content that feels authentic,
            cinematic and worth remembering.
          </p>
        </motion.div>

        {/* =========================
            CONTACT AREA
        ========================== */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* =========================
              LEFT INFORMATION
          ========================== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              rounded-[24px]
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-8
              transition-colors
              duration-500
              md:p-10
            "
          >
            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
              Collaboration
            </p>

            <h3 className="mt-6 font-display text-3xl leading-tight text-[var(--foreground)] md:text-4xl">
              Let&apos;s build something
              <span className="italic text-[var(--gold)]">
                {" "}beautiful.
              </span>
            </h3>

            <p className="mt-6 font-sans text-sm leading-7 text-[var(--muted)]">
              Available for brand collaborations, UGC campaigns,
              fashion shoots, lifestyle content, product features
              and creative partnerships.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-6">

              {/* Email */}
              <div>
                <p className="mb-2 font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
                  Email
                </p>

                <a
                  href="mailto:thesabirlifecollab@email.com"
                  data-cursor
                  className="font-sans text-sm text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--gold)]"
                >
                  thesabirlifecollab@email.com
                </a>
              </div>

              {/* Location */}
              <div>
                <p className="mb-2 font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
                  Location
                </p>

                <p className="font-sans text-sm text-[var(--foreground)]">
                  Mumbai, India
                </p>
              </div>

             {/* Social */}
<div>
  <p className="mb-3 font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]">
    Social
  </p>

  <div className="flex flex-wrap gap-x-6 gap-y-3">
  <a
    href="https://www.instagram.com/thesabirlife"
    target="_blank"
    rel="noopener noreferrer"
    data-cursor
    className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition-colors duration-300 hover:text-[var(--gold)]"
  >
    Instagram ↗
  </a>

  <a
    href="https://youtube.com/@thesabirlife"
    target="_blank"
    rel="noopener noreferrer"
    data-cursor
    className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition-colors duration-300 hover:text-[var(--gold)]"
  >
    YouTube ↗
  </a>

  <a
    href="https://www.facebook.com/thesabirlifeofficial"
    target="_blank"
    rel="noopener noreferrer"
    data-cursor
    className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition-colors duration-300 hover:text-[var(--gold)]"
  >
    Facebook ↗
  </a>
</div>
</div>

            </div>
          </motion.div>

          {/* =========================
              CONTACT FORM
          ========================== */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
              rounded-[24px]
              border
              border-[var(--border)]
              bg-[var(--surface)]
              p-8
              transition-colors
              duration-500
              md:p-10
            "
          >
            <div className="grid gap-6 md:grid-cols-2">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-3 block font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  className="
                    w-full
                    border-b
                    border-[var(--border)]
                    bg-transparent
                    px-0
                    py-3
                    font-sans
                    text-sm
                    text-[var(--foreground)]
                    outline-none
                    transition-colors
                    duration-300
                    placeholder:text-[var(--muted)]
                    focus:border-[var(--gold)]
                  "
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="
                    w-full
                    border-b
                    border-[var(--border)]
                    bg-transparent
                    px-0
                    py-3
                    font-sans
                    text-sm
                    text-[var(--foreground)]
                    outline-none
                    transition-colors
                    duration-300
                    placeholder:text-[var(--muted)]
                    focus:border-[var(--gold)]
                  "
                />
              </div>

            </div>

            {/* Brand */}
            <div className="mt-8">
              <label
                htmlFor="brand"
                className="mb-3 block font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]"
              >
                Brand / Company
              </label>

              <input
                id="brand"
                name="brand"
                type="text"
                placeholder="Brand name"
                required
                className="
                  w-full
                  border-b
                  border-[var(--border)]
                  bg-transparent
                  px-0
                  py-3
                  font-sans
                  text-sm
                  text-[var(--foreground)]
                  outline-none
                  transition-colors
                  duration-300
                  placeholder:text-[var(--muted)]
                  focus:border-[var(--gold)]
                "
              />
            </div>

            {/* Collaboration Type */}
            <div className="mt-8">
              <label
                htmlFor="collaboration"
                className="mb-3 block font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]"
              >
                Collaboration Type
              </label>

              <select
                id="collaboration"
                name="collaboration"
                defaultValue=""
                required
                className="
                  w-full
                  border-b
                  border-[var(--border)]
                  bg-[var(--surface)]
                  px-0
                  py-3
                  font-sans
                  text-sm
                  text-[var(--foreground)]
                  outline-none
                  transition-colors
                  duration-300
                  focus:border-[var(--gold)]
                "
              >
                <option value="" disabled>
                  Select collaboration
                </option>

                <option value="ugc">
                  UGC Campaign
                </option>

                <option value="fashion">
                  Fashion Campaign
                </option>

                <option value="lifestyle">
                  Lifestyle Campaign
                </option>

                <option value="product">
                  Product Review
                </option>

                <option value="brand">
                  Brand Partnership
                </option>

                <option value="other">
                  Other
                </option>
              </select>
            </div>

            {/* Message */}
            <div className="mt-8">
              <label
                htmlFor="message"
                className="mb-3 block font-sans text-[8px] font-semibold uppercase tracking-[0.35em] text-[var(--muted)]"
              >
                Tell Me About It
              </label>

              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell me about your campaign or idea..."
                required
                className="
                  w-full
                  resize-none
                  border-b
                  border-[var(--border)]
                  bg-transparent
                  px-0
                  py-3
                  font-sans
                  text-sm
                  text-[var(--foreground)]
                  outline-none
                  transition-colors
                  duration-300
                  placeholder:text-[var(--muted)]
                  focus:border-[var(--gold)]
                "
              />
            </div>

            {/* =========================
                STATUS MESSAGE
            ========================== */}
            {status.message && (
              <div
                className={`
                  mt-6
                  rounded-xl
                  border
                  px-4
                  py-3
                  text-center
                  font-sans
                  text-xs
                  transition-all
                  duration-300
                  ${
                    status.type === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                      : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                  }
                `}
              >
                {status.type === "success" ? "✓ " : "⚠ "}
                {status.message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              data-cursor
              disabled={isSubmitting}
              className="
                mt-10
                w-full
                rounded-full
                bg-[var(--gold-light)]
                px-8
                py-4
                font-sans
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-[var(--background)]
                transition-all
                duration-300
                hover:brightness-110
                hover:shadow-[0_0_35px_rgba(201,162,39,0.2)]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {isSubmitting
                ? "SENDING..."
                : "SEND COLLABORATION REQUEST →"}
            </button>

          </motion.form>
        </div>
      </div>
    </section>
  );
}