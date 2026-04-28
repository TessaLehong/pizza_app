import Link from "next/link";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.logo}>Pizza Corner</p>
            <p className={styles.brandDesc}>
              Fresh pizza, made your way. Order online and have it delivered hot to your door.
            </p>
          </div>
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <p className={styles.groupTitle}>Pages</p>
              <Link href="/" className={styles.link}>Home</Link>
              <Link href="/order" className={styles.link}>Place an Order</Link>
              <Link href="/dashboard" className={styles.link}>Dashboard</Link>
              <Link href="/analytics" className={styles.link}>Analytics</Link>
            </div>
            <div className={styles.linkGroup}>
              <p className={styles.groupTitle}>Contact</p>
              <p className={styles.infoText}> location: Pretoria, South Africa</p>
              <p className={styles.infoText}> phone number :012 345 6789</p>
              <p className={styles.infoText}>email:customerservice@pizzacorner.co.za</p>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>© {year} Pizza Corner. All rights reserved.</p>
          <p className={styles.copy}>Copyrights reserved</p>
        </div>
      </div>
    </footer>
  );
}