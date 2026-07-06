import { MapPin, Phone, Clock } from "lucide-react";
import Reveal from "./Reveal";
import { business, hours } from "@/data/siteData";
import styles from "./Location.module.css";

export default function Location() {
  return (
    <section id="location" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <Reveal direction="right" className={styles.mapWrap}>
          <div className={styles.mapFrame}>
            <iframe
              src={business.mapEmbedSrc}
              title={`Map to ${business.fullName}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.15} className={styles.info}>
          <span className="eyebrow">Visit Us</span>
          <h2 className={styles.heading}>Location &amp; Contact</h2>
          <hr className="divider" />

          <div className={styles.infoRow}>
            <MapPin size={20} className={styles.infoIcon} />
            <a href={business.mapsHref} target="_blank" rel="noreferrer" className={styles.infoText}>
              {business.address}
            </a>
          </div>

          <div className={styles.infoRow}>
            <Phone size={20} className={styles.infoIcon} />
            <a href={business.phoneHref} className={styles.infoText}>
              {business.phone}
            </a>
          </div>

          <div className={styles.infoRow}>
            <Clock size={20} className={styles.infoIcon} />
            <div className={styles.hoursList}>
              {hours.map((h) => (
                <p key={h.day} className={styles.infoText}>
                  <strong>{h.day}:</strong> {h.time}
                </p>
              ))}
            </div>
          </div>

          <a href={business.phoneHref} className={`btn btn-primary ${styles.cta}`}>
            Call to Reserve
          </a>
        </Reveal>
      </div>
    </section>
  );
}
