import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { business, testimonials } from "@/data/siteData";
import styles from "./Reviews.module.css";

const AUTO_ADVANCE_MS = 6000;

export default function Reviews() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const timerRef = useRef(null);

  const paginate = useCallback((newDirection) => {
    setSlide(([current]) => {
      const total = testimonials.length;
      const next = (current + newDirection + total) % total;
      return [next, newDirection];
    });
  }, []);

  const goTo = useCallback((target) => {
    setSlide(([current]) => [target, target > current ? 1 : -1]);
  }, []);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => paginate(1), AUTO_ADVANCE_MS);
  }, [paginate]);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

  const current = testimonials[index];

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

        <Reveal delay={0.1} className={styles.slider}>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navPrev}`}
            onClick={() => {
              paginate(-1);
              resetTimer();
            }}
            aria-label="Previous review"
          >
            <ChevronLeft size={20} />
          </button>

          <div className={styles.viewport}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                className={styles.card}
                custom={direction}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) {
                    paginate(1);
                    resetTimer();
                  } else if (info.offset.x > 80) {
                    paginate(-1);
                    resetTimer();
                  }
                }}
                initial={{ opacity: 0, x: direction >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -60 : 60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Quote className={styles.quoteIcon} size={28} strokeWidth={1.5} />
                <p className={styles.quote}>{current.quote}</p>
                <div className={styles.footerRow}>
                  <span className={styles.name}>{current.name}</span>
                  <span className={styles.stars}>
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={() => {
              paginate(1);
              resetTimer();
            }}
            aria-label="Next review"
          >
            <ChevronRight size={20} />
          </button>
        </Reveal>

        <div className={styles.dots}>
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              onClick={() => {
                goTo(i);
                resetTimer();
              }}
              aria-label={`Show review from ${t.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
