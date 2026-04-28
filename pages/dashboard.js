import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OrdersTable from '../components/OrdersTable';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Orders Dashboard</h1>
            <p className={styles.subtitle}>Manage and track all incoming pizza orders</p>
          </div>
          <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={styles.dotNew} /> New
            </span>
            <span className={styles.legendItem}>
              <span className={styles.dotProgress} /> In Progress
            </span>
            <span className={styles.legendItem}>
              <span className={styles.dotReady} /> Ready
            </span>
          </div>
        </div>
        <OrdersTable />
      </main>
      <Footer />
    </>
  );
}
 