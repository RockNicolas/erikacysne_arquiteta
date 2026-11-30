"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Monogram } from "@/components/ui/Monogram";
import { nav, site, whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.nav}>
      <Link className={styles.brand} href="/" aria-label={ui.home}>
        <Monogram />
        <span className={styles.name}>
          {site.name.toUpperCase()}
          <small>{site.tagline.toUpperCase()}</small>
        </span>
      </Link>
      <nav className={styles.links} aria-label={ui.sections}>
        {nav.map((item) => {
          const isPage = !item.href.includes("#");
          const active = isPage && pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={`${isPage ? styles.page : ""} ${active ? styles.active : ""}`} aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <a className={`btn ${styles.cta}`} href={whatsappUrl()} target="_blank" rel="noopener">
        {ui.schedule}
      </a>
      <MobileMenu />
    </header>
  );
}
