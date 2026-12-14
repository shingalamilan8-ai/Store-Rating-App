export default function Select({ label, error, children, ...rest }) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <select className="field-input" {...rest}>{children}</select>
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}