import styles from '../styles/SearchFilter.module.css';

export default function SearchFilter({ search, setSearch, status, setStatus }) {
  return (
    <div className={styles.bar}>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or order ref..."
          className={styles.searchInput}
        />
        {search && (
          <button className={styles.clearBtn} onClick={() => setSearch('')}>✕</button>
        )}
      </div>
      <div className={styles.filters}>
        {['', 'New', 'In Progress', 'Ready'].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`${styles.filterBtn} ${status === s ? styles.filterBtnActive : ''}`}
          >
            {s || 'All'}
          </button>
        ))}
      </div>
    </div>
  );
}