import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { contactSection as section } from "@/content/home";
import { contact, whatsappUrl } from "@/content/site";
import styles from "./Contact.module.css";

export function Contact() {
  const channels = [
    { label: section.labels.phone, value: contact.phoneDisplay, href: `tel:+${contact.whatsapp}` },
    { label: section.labels.email, value: contact.email, href: `mailto:${contact.email}` },
    { label: section.labels.instagram, value: contact.instagramHandle, href: contact.instagramUrl },
  ];
  return (
    <section className={styles.contact} id="contato">
      <div className={styles.bg}>
        <Image src={section.image} alt="" fill sizes="100vw" />
      </div>
      <div className={styles.content}>
        <Reveal>
          <p className="kicker">{section.kicker}</p>
          <h2 className={`h2 ${styles.title}`}>
            {section.title} <em>{section.highlight}</em>
          </h2>
        </Reveal>
        <Reveal className={styles.ctas}>
          <a className="btn" href={whatsappUrl()} target="_blank" rel="noopener">{section.cta}</a>
          <a className={`btn btn-ghost ${styles.handle}`} href={contact.instagramUrl} target="_blank" rel="noopener">{contact.instagramHandle}</a>
        </Reveal>
        <Reveal className={styles.list}>
          {channels.map((c) => (
            <a key={c.label} href={c.href}>
              <small>{c.label}</small>
              {c.value}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
