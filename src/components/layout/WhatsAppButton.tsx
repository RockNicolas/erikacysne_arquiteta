import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import styles from "./WhatsAppButton.module.css";

export function WhatsAppButton() {
  return (
    <a className={styles.wa} href={whatsappUrl()} target="_blank" rel="noopener" aria-label={ui.whatsappFloating}>
      <WhatsAppIcon />
    </a>
  );
}
