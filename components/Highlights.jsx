import { Utensils, Clock, Leaf } from "lucide-react";
import Reveal from "./Reveal";
import { highlights } from "@/data/siteData";
import styles from "./Highlights.module.css";

const ICONS = { Utensils, Clock, Leaf };

export default function Highlights() {
  return (
    <section id="highlights" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {highlights.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={i * 0.15} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
