import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { business, testimonials } from "@/data/siteData";
import styles from "./Reviews.module.css";

export default function Reviews() {
  return (
    <section id="reviews" className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className="eyebrow">Reviews</span>
          <h2 className={styles.heading}>What Guests Are Saying</h2>

          <div className={styles.scoreRow}>
            <span className={styles.score}>{business.rating.score}</span>
            <div className={styles.scoreDetails}>
              <span className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className={styles.scoreLabel}>
                Based on {business.rating.count} {business.rating.label}
              </span>
            </div>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.15} className={styles.card}>
              <Quote className={styles.quoteIcon} size={28} strokeWidth={1.5} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.footerRow}>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
