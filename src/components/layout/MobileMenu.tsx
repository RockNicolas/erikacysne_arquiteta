"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contact, nav, whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import styles from "./MobileMenu.module.css";

const links = [{ label: ui.home_link, href: "/" }, ...nav];

/** Botão de três tracinhos e painel de navegação para celular e tablet. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Fecha o menu quando a rota muda (inclusive pelo botão "voltar").
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 981px)");
    const onResize = () => desktop.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={`${styles.toggle} ${open ? styles.opened : ""}`} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? ui.closeMenu : ui.openMenu} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>
      <AnimatePresence>
        {open && (
          <m.nav id="menu-mobile" className={styles.panel} aria-label={ui.sections} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
            {links.map((item, i) => (
              <m.div key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.06 }}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </m.div>
            ))}
            <a className="btn" href={whatsappUrl()} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
              {ui.schedule}
            </a>
            <a className={styles.handle} href={contact.instagramUrl} target="_blank" rel="noopener">
              {contact.instagramHandle}
            </a>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
