import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { business } from "@/data/siteData";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "#highlights", label: "Highlights" },
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "Our Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Visit Us" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#hero" className={styles.brand} aria-label={`${business.fullName} home`}>
          <Logo size="sm" />
        </a>

        <nav className={styles.links}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href={business.phoneHref} className={`${styles.callBtn} btn btn-outline`}>
          <Phone size={16} />
          {business.phone}
        </a>

        <button
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.mobileLink} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={business.phoneHref} className={`${styles.mobileCall} btn btn-primary`}>
            <Phone size={16} />
            {business.phone}
          </a>
        </div>
      )}
    </header>
  );
}
