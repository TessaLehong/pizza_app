export default function StatusBadge({ status }) {
  const colors = {
    New: 'red',
    'In Progress': 'orange',
    Ready: 'green'
  };

  return (
    <span
      style={{
        background: colors[status],
        color: '#fff',
        padding: '6px 12px',
        borderRadius: '20px'
      }}
    >
      {status}
    </span>
  );
}