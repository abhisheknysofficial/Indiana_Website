import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ChevronDown } from "lucide-react";
import { business } from "@/data/siteData";
import styles from "./Hero.module.css";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  delay: (i % 9) * 0.9,
  duration: 7 + (i % 5),
  size: 3 + (i % 4),
}));

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={sectionRef} className={styles.hero}>
      <motion.div className={styles.bgLayer} style={{ y: bgY }}>
        <div className={styles.vignette} />
        <SteamMark />
        <div className={styles.particles}>
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className={styles.particle}
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        className={styles.content}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="container">
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {business.headline}
          </motion.span>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            {business.name}
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            {business.tagline} &middot; {business.city}
          </motion.p>

          <motion.div
            className={styles.rating}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.65 }}
          >
            <span className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className={styles.ratingText}>
              {business.rating.score} ({business.rating.count} {business.rating.label})
            </span>
          </motion.div>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
          >
            <a href="#menu" className="btn btn-primary">
              View Menu
            </a>
            <a href={business.phoneHref} className="btn btn-outline">
              Reserve a Table
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#highlights"
        className={styles.scrollCue}
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
}

function SteamMark() {
  return (
    <svg className={styles.steamSvg} viewBox="0 0 200 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className={`${styles.wisp} ${styles.wisp1}`} d="M70 260 C 55 220, 90 200, 75 160 C 62 130, 90 110, 80 70" />
      <path className={`${styles.wisp} ${styles.wisp2}`} d="M100 260 C 115 215, 85 195, 100 155 C 112 120, 88 105, 100 60" />
      <path className={`${styles.wisp} ${styles.wisp3}`} d="M130 260 C 145 220, 112 200, 128 160 C 140 128, 112 112, 122 70" />
    </svg>
  );
}
