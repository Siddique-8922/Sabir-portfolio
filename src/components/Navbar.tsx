"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "SERVICES", href: "#services" },
  { name: "PORTFOLIO", href: "#portfolio" },
  { name: "BRANDS", href: "#brands" },
  { name: "CONTACT", href: "#contact" },
];

const instagramUrl =
  "https://www.instagram.com/thesabirlife?igsh=MWh3dHRmbWc5MXcycQ==";

/* =========================
   INSTAGRAM ICON
========================= */
function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="0.8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  /* =========================
     LOAD SAVED THEME
  ========================== */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.remove("light");
      setDarkMode(true);
    }

    setMounted(true);
  }, []);

  /* =========================
     THEME TOGGLE
  ========================== */
  const toggleTheme = () => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.add("light");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      html.classList.remove("light");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  /* =========================
     CLOSE MOBILE MENU
  ========================== */
  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* =========================
          NAVBAR
      ========================== */}
      <header
        className="
          fixed
          left-0
          top-0
          z-[100]
          w-full
          border-b
          border-[var(--border)]
          bg-[var(--nav-bg)]
          backdrop-blur-xl
          transition-all
          duration-500
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[86px]
            max-w-[1800px]
            items-center
            justify-between
            px-6
            md:px-10
            lg:px-16
          "
        >

          {/* =========================
              LOGO
          ========================== */}
          <a
            href="#home"
            data-cursor
            onClick={handleNavigation}
            className="
              font-display
              text-[16px]
              tracking-[0.28em]
              text-[var(--foreground)]
              transition-all
              duration-300
              hover:text-[var(--gold)]
              sm:text-[18px]
            "
          >
            THE SABIR LIFE
          </a>

          {/* =========================
              DESKTOP NAVIGATION
          ========================== */}
          <nav className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                data-cursor
                className="
                  group
                  relative
                  font-sans
                  text-[10px]
                  font-bold
                  tracking-[0.2em]
                  text-[var(--foreground)]
                  transition-colors
                  duration-300
                  hover:text-[var(--gold)]
                "
              >
                {item.name}

                {/* Underline */}
                <span
                  className="
                    absolute
                    -bottom-2
                    left-0
                    h-px
                    w-0
                    bg-[var(--gold)]
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </a>
            ))}
          </nav>

          {/* =========================
              RIGHT SIDE
          ========================== */}
          <div className="flex items-center gap-3">

            {/* =========================
                INSTAGRAM
            ========================== */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              aria-label="Visit The Sabir Life on Instagram"
              title="Instagram"
              className="
                hidden
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-[var(--border)]
                bg-transparent
                text-[var(--foreground)]
                transition-all
                duration-300
                hover:border-[var(--gold)]
                hover:bg-[var(--gold)]/10
                hover:text-[var(--gold)]
                lg:flex
              "
            >
              <InstagramIcon />
            </a>

            {/* =========================
                THEME TOGGLE
            ========================== */}
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                data-cursor
                aria-label={
                  darkMode
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                className="
                  group
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[var(--border)]
                  bg-transparent
                  text-[var(--gold)]
                  transition-all
                  duration-300
                  hover:border-[var(--gold)]
                  hover:bg-[var(--gold)]/10
                "
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  {darkMode ? (
                    <motion.span
                      key="sun"
                      initial={{
                        rotate: -90,
                        scale: 0.5,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        scale: 1,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: 90,
                        scale: 0.5,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                    >
                      <Sun
                        size={16}
                        strokeWidth={1.5}
                      />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{
                        rotate: 90,
                        scale: 0.5,
                        opacity: 0,
                      }}
                      animate={{
                        rotate: 0,
                        scale: 1,
                        opacity: 1,
                      }}
                      exit={{
                        rotate: -90,
                        scale: 0.5,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                    >
                      <Moon
                        size={16}
                        strokeWidth={1.5}
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            )}

            {/* =========================
                COLLABORATE BUTTON
            ========================== */}
            <a
              href="#contact"
              data-cursor
              className="
                hidden
                rounded-full
                bg-[var(--gold-light)]
                px-7
                py-3.5
                font-sans
                text-[10px]
                font-bold
                tracking-[0.18em]
                text-[var(--background)]
                transition-all
                duration-300
                hover:scale-[1.03]
                hover:brightness-110
                hover:shadow-[0_0_30px_rgba(201,162,39,0.2)]
                sm:block
              "
            >
              COLLABORATE
            </a>

            {/* =========================
                MOBILE MENU BUTTON
            ========================== */}
            <button
              type="button"
              onClick={() =>
                setMenuOpen((prev) => !prev)
              }
              aria-label={
                menuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={menuOpen}
              data-cursor
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-[var(--border)]
                bg-transparent
                text-[var(--gold)]
                transition-all
                duration-300
                hover:border-[var(--gold)]
                hover:bg-[var(--gold)]/10
                lg:hidden
              "
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{
                      rotate: -90,
                      opacity: 0,
                    }}
                    animate={{
                      rotate: 0,
                      opacity: 1,
                    }}
                    exit={{
                      rotate: 90,
                      opacity: 0,
                    }}
                  >
                    <X
                      size={19}
                      strokeWidth={1.5}
                    />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{
                      rotate: 90,
                      opacity: 0,
                    }}
                    animate={{
                      rotate: 0,
                      opacity: 1,
                    }}
                    exit={{
                      rotate: -90,
                      opacity: 0,
                    }}
                  >
                    <Menu
                      size={19}
                      strokeWidth={1.5}
                    />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* =========================
            MOBILE MENU
        ========================== */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                overflow-hidden
                border-t
                border-[var(--border)]
                bg-[var(--nav-bg)]
                backdrop-blur-xl
                lg:hidden
              "
            >
              <nav className="flex flex-col px-6 py-6">

                {/* Navigation Links */}
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    data-cursor
                    onClick={handleNavigation}
                    initial={{
                      x: -15,
                      opacity: 0,
                    }}
                    animate={{
                      x: 0,
                      opacity: 1,
                    }}
                    transition={{
                      delay: index * 0.04,
                      duration: 0.25,
                    }}
                    className="
                      border-b
                      border-[var(--border)]
                      py-4
                      font-sans
                      text-[11px]
                      font-bold
                      tracking-[0.25em]
                      text-[var(--foreground)]
                      transition-colors
                      duration-300
                      hover:text-[var(--gold)]
                    "
                  >
                    {item.name}
                  </motion.a>
                ))}

                {/* =========================
                    MOBILE INSTAGRAM
                ========================== */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavigation}
                  data-cursor
                  className="
                    flex
                    items-center
                    gap-3
                    border-b
                    border-[var(--border)]
                    py-4
                    font-sans
                    text-[11px]
                    font-bold
                    tracking-[0.25em]
                    text-[var(--foreground)]
                    transition-colors
                    duration-300
                    hover:text-[var(--gold)]
                  "
                >
                  <InstagramIcon />

                  INSTAGRAM
                </a>

                {/* =========================
                    MOBILE COLLABORATE
                ========================== */}
                <a
                  href="#contact"
                  onClick={handleNavigation}
                  data-cursor
                  className="
                    mt-5
                    rounded-full
                    bg-[var(--gold-light)]
                    px-6
                    py-4
                    text-center
                    font-sans
                    text-[10px]
                    font-bold
                    tracking-[0.2em]
                    text-[var(--background)]
                    transition-all
                    duration-300
                    hover:brightness-110
                  "
                >
                  COLLABORATE →
                </a>

              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}