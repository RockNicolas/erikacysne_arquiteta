"use client";

import * as m from "framer-motion/m";

export function DrawLine({ className }: { className: string }) {
  return (
    <m.li
      aria-hidden="true"
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: "easeInOut" }}
    />
  );
}
