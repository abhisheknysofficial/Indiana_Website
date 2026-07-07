import { Facebook, Instagram, MessageCircle, MessageSquare } from "lucide-react";
import Logo from "./Logo";
import { business, socials } from "@/data/siteData";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <Logo size="md" />
          <p className={styles.tagline}>{business.tagline}</p>
        </div>

        <div className={styles.column}>
          <h4 className={styles.colTitle}>Contact</h4>
          <a href={business.mapsHref} target="_blank" rel="noreferrer" className={styles.colLink}>
            {business.address}
          </a>
          <a href={business.phoneHref} className={styles.colLink}>
            {business.phone}
          </a>
        </div>

        <div className={styles.column}>
          <h4 className={styles.colTitle}>Follow Us</h4>
          <div className={styles.socialRow}>
            <a
              href={socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className={styles.socialIcon}
            >
              <Facebook size={18} />
            </a>
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className={styles.socialIcon}
            >
              <Instagram size={18} />
            </a>
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className={styles.socialIcon}
            >
              <MessageSquare size={18} />
            </a>
            <a href={socials.line} target="_blank" rel="noreferrer" aria-label="Line" className={styles.socialIcon}>
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>
          &copy; {new Date().getFullYear()} {business.fullName}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
