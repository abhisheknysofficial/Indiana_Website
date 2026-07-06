import Image from "next/image";
import Reveal from "./Reveal";
import { about } from "@/data/siteData";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <Reveal direction="right" className={styles.visual}>
          <div className={styles.visualFrame}>
            <Image
              src="/assets/gallery/dal-makhani.jpg"
              alt="Dal makhani served in a traditional copper pot at Indiana"
              fill
              sizes="(max-width: 850px) 90vw, 45vw"
              className={styles.visualImage}
            />
          </div>
          <div className={styles.visualAccent} />
        </Reveal>

        <Reveal direction="left" delay={0.15} className={styles.copy}>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className={styles.heading}>{about.heading}</h2>
          <hr className="divider" />
          {about.paragraphs.map((p, i) => (
            <p key={i} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
