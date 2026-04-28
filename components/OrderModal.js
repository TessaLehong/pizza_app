import styles from '../styles/OrderModal.module.css';

export default function OrderModal({ order, onClose }) {
  if (!order) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        <div className={styles.modalHeader}>
          <div>
            <p className={styles.modalRef}>{order.ref}</p>
            <h2 className={styles.modalTitle}>Order Details</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.modalBody}>

          <div className={styles.detailGroup}>
            <p className={styles.groupLabel}>Customer Info</p>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Name</span>
                <span className={styles.detailVal}>{order.name}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Phone</span>
                <span className={styles.detailVal}>{order.phone || '—'}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Email</span>
                <span className={styles.detailVal}>{order.email || '—'}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Address</span>
                <span className={styles.detailVal}>{order.address || '—'}</span>
              </div>
            </div>
          </div>

          <div className={styles.detailGroup}>
            <p className={styles.groupLabel}>Pizza Details</p>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Size</span>
                <span className={styles.detailVal}>{order.size || '—'}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Toppings</span>
                <span className={styles.detailVal}>
                  {order.toppings && order.toppings.length > 0
                    ? order.toppings.join(', ')
                    : '—'}
                </span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailKey}>Extras</span>
                <span className={styles.detailVal}>
                  {order.extras && order.extras.length > 0
                    ? order.extras.join(', ')
                    : 'None'}
                </span>
              </div>
            </div>
          </div>

          {order.comments && (
            <div className={styles.detailGroup}>
              <p className={styles.groupLabel}>Special Requests</p>
              <p className={styles.commentsText}>{order.comments}</p>
            </div>
          )}

          <div className={styles.modalFooter}>
            <div className={styles.footerLeft}>
              <span className={styles.placedAt}>
                Placed: {order.placedAt ? new Date(order.placedAt).toLocaleString() : '—'}
              </span>
            </div>
            <div className={styles.totalBox}>
              <span className={styles.totalLabel}>Total</span>
              <span className={styles.totalVal}>R{order.total}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}