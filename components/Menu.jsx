import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { menu } from "@/data/menuData";
import styles from "./Menu.module.css";

export default function Menu() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = menu[activeIndex];

  return (
    <section id="menu" className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className="eyebrow">The Menu</span>
          <h2 className={styles.heading}>Full Menu</h2>
          <hr className="divider" />
        </Reveal>

        <Reveal delay={0.1} className={styles.tabs}>
          {menu.map((cat, i) => (
            <button
              key={cat.category}
              className={`${styles.tab} ${i === activeIndex ? styles.tabActive : ""}`}
              onClick={() => setActiveIndex(i)}
            >
              {cat.category}
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.category}
            className={styles.itemsGrid}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {active.items.map((item) => (
              <div key={item.name} className={styles.item}>
                <div className={styles.itemTop}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <span className={styles.itemPrice}>฿{item.price}</span>
                </div>
                <p className={styles.itemDesc}>{item.description}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
