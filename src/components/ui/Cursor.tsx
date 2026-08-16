"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (event: MouseEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      setVisible(true);
    };

    const mouseLeave = () => {
      setVisible(false);
    };

    const mouseEnterInteractive = () => {
      setHovering(true);
    };

    const mouseLeaveInteractive = () => {
      setHovering(false);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", mouseLeave);

    const interactiveElements = document.querySelectorAll(
      "a, button, [data-cursor]"
    );

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", mouseEnterInteractive);
      element.addEventListener("mouseleave", mouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", mouseLeave);

      interactiveElements.forEach((element) => {
        element.removeEventListener(
          "mouseenter",
          mouseEnterInteractive
        );

        element.removeEventListener(
          "mouseleave",
          mouseLeaveInteractive
        );
      });
    };
  }, []);

  return (
    <motion.div
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[9999]
        hidden
        h-9
        w-9
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        border
        border-[var(--gold)]
        md:block
      "
      animate={{
        x: position.x,
        y: position.y,
        scale: hovering ? 1.45 : 1,
        opacity: visible ? 1 : 0,
      }}
      transition={{
        x: {
          type: "spring",
          stiffness: 500,
          damping: 35,
          mass: 0.2,
        },
        y: {
          type: "spring",
          stiffness: 500,
          damping: 35,
          mass: 0.2,
        },
        scale: {
          duration: 0.2,
        },
        opacity: {
          duration: 0.2,
        },
      }}
    >
      <span
        className="
          absolute
          left-1/2
          top-1/2
          h-1.5
          w-1.5
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[var(--gold)]
        "
      />
    </motion.div>
  );
}