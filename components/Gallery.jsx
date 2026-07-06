import Image from "next/image";
import Reveal from "./Reveal";
import { gallery } from "@/data/siteData";
import styles from "./Gallery.module.css";

export default function Gallery() {
  return (
    <section id="gallery" className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className="eyebrow">The Gallery</span>
          <h2 className={styles.heading}>A Glimpse Inside</h2>
          <hr className="divider" style={{ marginLeft: "auto", marginRight: "auto" }} />
        </Reveal>

        <div className={styles.grid}>
          {gallery.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.1} className={styles.tile}>
              <div className={styles.tileInner}>
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 800px) 50vw, 33vw"
                  className={styles.tileImage}
                />
                <div className={styles.overlay}>
                  <span className={styles.overlayLabel}>{item.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
