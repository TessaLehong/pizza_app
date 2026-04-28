import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OrderForm from "../components/OrderForm";
import styles from "../styles/OrderModal.module.css";

export default function OrderPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Place Your Order</h1>
          <p className={styles.subtitle}>Fresh pizza made your way — customise and order below.</p>
        </div>
        <OrderForm />
      </main>
      <Footer />
    </>
  );
}