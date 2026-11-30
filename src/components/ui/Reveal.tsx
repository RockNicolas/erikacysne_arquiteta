"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

const offsets = {
  up: { y: 64 },
  left: { x: -72 },
  right: { x: 72 },
  zoom: { y: 48, scale: 0.92 },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: keyof typeof offsets;
}

/** Aparece conforme a rolagem (opacidade e movimento, sem blur). */
export function Reveal({ children, className, delay = 0, from = "up" }: RevealProps) {
  return (
    <m.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </m.div>
  );
}
