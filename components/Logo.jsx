import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { business } from "@/data/siteData";
import styles from "./Logo.module.css";

// Tries the real brand mark at /public/assets/logo.png first.
// Falls back to a styled text wordmark if the file is ever missing.
export default function Logo({ size = "md" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    // A 404 can happen before hydration attaches onError, so also check on mount.
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgFailed(true);
    }
  }, []);

  if (imgFailed) {
    return (
      <span className={`${styles.textLogo} ${styles[size]}`}>
        {business.name}
        <span className={styles.textLogoTagline}>{business.tagline}</span>
      </span>
    );
  }

  return (
    <Image
      ref={imgRef}
      src="/assets/logo.png"
      alt={`${business.fullName} logo`}
      width={4720}
      height={2560}
      priority
      className={`${styles.imgLogo} ${styles[size]}`}
      onError={() => setImgFailed(true)}
    />
  );
}
