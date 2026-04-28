import Link from "next/link";
import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <p className={styles.tagline}>Fresh. Hot. Delivered.</p>
        <h1 className={styles.heading}>
          Pizza Made <span className={styles.highlight}>Your Way</span>
        </h1>
        <p className={styles.sub}>
          Hand-tossed bases, premium toppings, and a whole lot of love
          baked into every slice. Build your perfect pizza and have it
          ready in minutes.
        </p>
        <div className={styles.actions}>
          <Link href="/order" className={styles.primaryBtn}>
            Order Now
          </Link>
          <a href="#featured" className={styles.secondaryBtn}>
            See Our Menu
          </a>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>10+</span>
            <span className={styles.statLabel}>Toppings</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>2</span>
            <span className={styles.statLabel}>Crust Styles</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>30min</span>
            <span className={styles.statLabel}>Avg. Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}