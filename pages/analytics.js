import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Charts from '../components/Charts';
import styles from '../styles/Analytics.module.css';

export default function Analytics() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Sales Analytics</h1>
            <p className={styles.subtitle}>Weekly performance overview for Pizza Corner</p>
          </div>
          <div className={styles.badge}>
            This Week
          </div>
        </div>
        <Charts />
      </main>
      <Footer />
    </>
  );
}