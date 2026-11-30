"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";
import styles from "./Intro.module.css";

/** Abertura animada: só no primeiro carregamento da página inicial. */
export function Intro() {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname === "/");

  if (active && pathname !== "/") setActive(false);
  if (!active) return null;

  return (
    <div className={styles.intro} data-intro="" aria-hidden="true">
      {/* A "janela": começa do tamanho da moldura da logo e cresce até revelar o site. */}
      <div className={styles.portal} />
      <div className={styles.center}>
        <div className={styles.mark}>
          <svg viewBox="0 0 120 120">
            <rect x="1" y="1" width="118" height="118" />
            <rect x="10" y="10" width="100" height="100" />
          </svg>
          <span>{site.monogram}</span>
        </div>
        <span className={styles.name}>{site.name.toUpperCase()}</span>
        <span className={styles.line} />
        <span className={styles.sub}>{site.tagline}</span>
      </div>
    </div>
  );
}
