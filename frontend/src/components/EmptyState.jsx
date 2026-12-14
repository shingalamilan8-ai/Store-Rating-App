export default function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
      <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>{title}</h3>
      {description && (
        <p className="muted text-sm" style={{ margin: '0 0 16px' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  );
}