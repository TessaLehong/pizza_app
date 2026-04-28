import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MyOrders() {
  const orders = [
    {
      ref: 'PZ1023',
      total: 'R145',
      status: 'Ready',
      date: '23 Apr 2026'
    },
    {
      ref: 'PZ1024',
      total: 'R120',
      status: 'In Progress',
      date: '23 Apr 2026'
    }
  ];

  return (
    <>
      <Navbar />
      <main className="container">
        <h1>My Orders</h1>

        <div className="orders-grid">
          {orders.map((order, index) => (
            <div key={index} className="order-card">
              <h3>{order.ref}</h3>
              <p>Total: {order.total}</p>
              <p>Status: {order.status}</p>
              <p>Date: {order.date}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}