import { useState } from 'react';

export default function Input({
  label,
  error,
  type = 'text',
  ...rest
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && show ? 'text' : type;

  return (
    <div className="field">
      {label && <label className="field-label">{label}</label>}
      <div style={{ position: 'relative' }}>
        <input
          className="field-input"
          type={inputType}
          {...rest}
          style={{
            paddingRight: isPassword ? 40 : undefined,
            ...(rest.style || {}),
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            style={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 16,
              padding: 4,
              lineHeight: 1,
            }}
            aria-label={show ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {show ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}