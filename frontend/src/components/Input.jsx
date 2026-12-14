export default function Input({
  label,
  error,
  type = 'text',
  ...rest
}) {
  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <input className="field-input" type={type} {...rest} />
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}