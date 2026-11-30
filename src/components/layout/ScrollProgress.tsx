"use client";

import { useScroll } from "framer-motion";
import * as m from "framer-motion/m";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress, originX: 0, position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 40, background: "var(--gold)" }}
    />
  );
}
