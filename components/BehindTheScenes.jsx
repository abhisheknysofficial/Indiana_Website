import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import Reveal from "./Reveal";
import { videos } from "@/data/siteData";
import styles from "./BehindTheScenes.module.css";

export default function BehindTheScenes() {
  const videoRefs = useRef({});
  const [playingId, setPlayingId] = useState(null);

  const toggle = (id) => {
    const el = videoRefs.current[id];
    if (!el) return;

    if (playingId && playingId !== id) {
      videoRefs.current[playingId]?.pause();
    }

    if (el.paused) {
      // Some browsers block unmuted autoplay even on a direct click; retry muted so playback never silently fails.
      el.play().catch(() => {
        el.muted = true;
        el.play().catch(() => {});
      });
      setPlayingId(id);
    } else {
      el.pause();
      setPlayingId(null);
    }
  };

  return (
    <section id="kitchen" className={styles.section}>
      <div className="container">
        <Reveal className={styles.header}>
          <span className="eyebrow">In The Kitchen</span>
          <h2 className={styles.heading}>Behind the Scenes</h2>
          <hr className="divider" style={{ marginLeft: "auto", marginRight: "auto" }} />
          <p className={styles.subheading}>Watch our chefs prepare each dish the traditional way, start to finish.</p>
        </Reveal>

        <div className={styles.grid}>
          {videos.map((item, i) => {
            const isPlaying = playingId === item.id;
            return (
              <Reveal key={item.id} delay={(i % 3) * 0.1} className={styles.card}>
                <button
                  type="button"
                  className={styles.cardButton}
                  onClick={() => toggle(item.id)}
                  aria-label={`${isPlaying ? "Pause" : "Play"} ${item.label} preparation video`}
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[item.id] = el;
                    }}
                    className={styles.video}
                    src={item.src}
                    loop
                    playsInline
                    preload="metadata"
                    onPause={() => setPlayingId((current) => (current === item.id ? null : current))}
                  />
                  <div className={`${styles.overlay} ${isPlaying ? styles.overlayPlaying : ""}`}>
                    <span className={styles.playIcon}>{isPlaying ? <Pause size={22} /> : <Play size={22} />}</span>
                    <span className={styles.cardLabel}>{item.label}</span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
