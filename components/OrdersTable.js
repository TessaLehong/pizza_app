"use client";

import { useState } from 'react';
import StatusBadge from './StatusBadge';
import OrderModal from './OrderModal';
import SearchFilter from './SearchFilter';
import styles from '../styles/Table.module.css';

const DEMO_ORDERS = [
  {
    id: 1001,
    ref: 'PZ-10014821',
    name: 'John Mokoena',
    phone: '0821234567',
    email: 'john@example.com',
    address: '12 Main St, Pretoria',
    size: 'Large',
    toppings: ['Pepperoni', 'Cheese', 'Mushroom'],
    extras: ['Garlic Sauce'],
    total: 187,
    status: 'New',
    placedAt: '2025-04-26T08:00:00.000Z',
  },
  {
    id: 1002,
    ref: 'PZ-10025034',
    name: 'Sarah Dlamini',
    phone: '0731234567',
    email: 'sarah@example.com',
    address: '45 Oak Ave, Centurion',
    size: 'Medium',
    toppings: ['Chicken', 'Olives'],
    extras: ['Coke'],
    total: 152,
    status: 'In Progress',
    placedAt: '2025-04-26T07:45:00.000Z',
  },
  {
    id: 1003,
    ref: 'PZ-10036612',
    name: 'Thabo Nkosi',
    phone: '0641234567',
    email: 'thabo@example.com',
    address: '8 Jacaranda Rd, Hatfield',
    size: 'Small',
    toppings: ['Cheese', 'Jalapeno'],
    extras: [],
    total: 95,
    status: 'Ready',
    placedAt: '2025-04-26T07:30:00.000Z',
  },
];

export default function OrdersTable() {
  const [orders, setOrders] = useState(loadOrders);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  function loadOrders() {
  if (typeof window === 'undefined') return DEMO_ORDERS;
  const stored = JSON.parse(localStorage.getItem('pizzaOrders') || '[]');
  const normalised = stored.map((o) => ({
    ...o,
    status: o.status === 'new' ? 'New' : o.status,
  }));
  return [...normalised, ...DEMO_ORDERS];
}

  function changeStatus(orderId, newStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );

    // Also update localStorage if it was a real order
    const stored = JSON.parse(localStorage.getItem('pizzaOrders') || '[]');
    const updated = stored.map((o) =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    localStorage.setItem('pizzaOrders', JSON.stringify(updated));
  }

  const filtered = orders.filter((order) => {
    const matchesSearch =
      order.name.toLowerCase().includes(search.toLowerCase()) ||
      order.ref.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter ? order.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        status={statusFilter}
        setStatus={setStatusFilter}
      />

      <div className={styles.tableWrapper}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyIcon}>🍕</p>
            <p className={styles.emptyText}>No orders found</p>
            <p className={styles.emptySub}>Try adjusting your search or filter</p>
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Order Ref</th>
                <th className={styles.th}>Customer</th>
                <th className={styles.th}>Size</th>
                <th className={styles.th}>Total</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>Update Status</th>
                <th className={styles.th}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className={styles.tr}>
                  <td className={styles.td}>
                    <span className={styles.refText}>{order.ref}</span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.nameText}>{order.name}</span>
                  </td>
                  <td className={styles.td}>{order.size || '—'}</td>
                  <td className={styles.td}>
                    <span className={styles.totalText}>R{order.total}</span>
                  </td>
                  <td className={styles.td}>
                    <StatusBadge status={order.status} />
                  </td>
                  <td className={styles.td}>
                    <select
                      value={order.status}
                      onChange={(e) => changeStatus(order.id, e.target.value)}
                      className={styles.statusSelect}
                    >
                      <option>New</option>
                      <option>In Progress</option>
                      <option>Ready</option>
                    </select>
                  </td>
                  <td className={styles.td}>
                    <button
                      className={styles.viewBtn}
                      onClick={() => setSelected(order)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className={styles.tableFooter}>
        <p className={styles.count}>
          Showing <strong>{filtered.length}</strong> of <strong>{orders.length}</strong> orders
        </p>
      </div>

      <OrderModal order={selected} onClose={() => setSelected(null)} />
    </>
  );
}